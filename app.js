const SUPABASE_URL="https://clktivheghgiffyugwuq.supabase.co";
const SUPABASE_KEY="sb_publishable_NhpAEoKa5RCzLKao3Up4dA_diLrt-bt";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false}});
const $=id=>document.getElementById(id);
let students=[],student=null,appRecord=null,current=null,selectedSyn=new Set(),selectedAnt=new Set(),selectedMorph=null;
let state={match:false,sentence:false,morph:false},attempts={match:0,sentence:0,morph:0},sentenceChecks=null,saving=false;

async function init(){
 const [sr,ar]=await Promise.all([
  db.from("students").select("id,first_name,display_order").eq("active",true).order("display_order"),
  db.from("apps").select("id,app_key,app_name").eq("app_key","wordquest").maybeSingle()
 ]);
 if(sr.error){$("connectionStatus").textContent="Could not load students";console.error(sr.error);return}
 if(ar.error||!ar.data){$("connectionStatus").textContent="Word Quest needs database setup";console.error(ar.error);return}
 students=sr.data||[];appRecord=ar.data;$("connectionStatus").textContent="Connected";
 students.forEach(s=>{const b=document.createElement("button");b.textContent=s.first_name;b.onclick=()=>selectStudent(s);$("studentGrid").appendChild(b)});
}
function selectStudent(s){student=s;$("studentBadge").textContent=s.first_name;$("studentView").classList.add("hidden");$("questView").classList.remove("hidden");loadWord()}
function dailyIndex(offset=0){const d=new Date(),seed=Number(`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`);return(seed+offset)%WORD_BANK.length}
let offset=0;
function loadWord(){
 current=WORD_BANK[dailyIndex(offset)];selectedSyn.clear();selectedAnt.clear();selectedMorph=null;
 state={match:false,sentence:false,morph:false};attempts={match:0,sentence:0,morph:0};sentenceChecks=null;saving=false;
 $("word").textContent=current.word;$("phonetic").textContent=current.phonetic;$("pos").textContent=current.pos;$("definition").textContent=current.definition;
 $("example").textContent=current.example;$("starter").textContent=current.sentence_starter;$("root").textContent=current.root;$("morpheme").textContent=current.morpheme;$("morphQuestion").textContent=current.morph_question;
 $("sentence").value="";["matchFeedback","sentenceFeedback","morphFeedback"].forEach(id=>{$(id).className="feedback hidden";$(id).textContent=""});
 ["checkMatch","checkSentence","checkMorph"].forEach(id=>{$(id).disabled=false});
 renderChoices();updateProgress();$("finishQuest").disabled=true;$("finishQuest").classList.remove("ready");$("finishQuest").textContent="🔒 Complete all three modules to save";$("saveStatus").textContent="";
}
function shuffled(a){return[...a].sort(()=>Math.random()-.5)}
function renderChoices(){
 const synOptions=shuffled([...current.synonyms,...current.distractors.slice(0,2)]);
 const antOptions=shuffled([...current.antonyms,...current.distractors.slice(2,4)]);
 $("synonyms").innerHTML=synOptions.map(x=>`<button class="option" data-kind="syn" data-value="${x}">${x}</button>`).join("");
 $("antonyms").innerHTML=antOptions.map(x=>`<button class="option" data-kind="ant" data-value="${x}">${x}</button>`).join("");
 $("morphOptions").innerHTML=current.morph_options.map((x,i)=>`<button class="option" data-kind="morph" data-value="${i}">${x}</button>`).join("");
 document.querySelectorAll(".option").forEach(b=>b.onclick=()=>choose(b));
}
function choose(b){
 const kind=b.dataset.kind,val=b.dataset.value;
 if(kind==="morph"){selectedMorph=Number(val);document.querySelectorAll('[data-kind="morph"]').forEach(x=>x.classList.remove("selected"));b.classList.add("selected");return}
 const set=kind==="syn"?selectedSyn:selectedAnt;if(set.has(val)){set.delete(val);b.classList.remove("selected")}else if(set.size<2){set.add(val);b.classList.add("selected")}
}
function setFeedback(id,good,text){$(id).className=`feedback ${good?"good":"try"}`;$(id).textContent=text}
function checkMatch(){
 attempts.match++;
 if(selectedSyn.size!==2||selectedAnt.size!==2){setFeedback("matchFeedback",false,"Select exactly two synonyms and two antonyms.");return}
 const synOk=[...selectedSyn].every(x=>current.synonyms.includes(x)),antOk=[...selectedAnt].every(x=>current.antonyms.includes(x));
 if(!synOk||!antOk){setFeedback("matchFeedback",false,"Not quite. Think carefully about which choices have similar and opposite meanings, then try again.");return}
 state.match=true;$("checkMatch").disabled=true;setFeedback("matchFeedback",true,"Correct — you matched both meanings and opposites.");updateProgress()
}
function analyseSentence(text){
 const clean=text.trim(),lower=clean.toLowerCase(),wordPattern=new RegExp(`\\b${current.word.toLowerCase()}\\b`);
 const tokens=clean.match(/[A-Za-z’'-]+/g)||[];
 const hasWord=wordPattern.test(lower),capital=/^[A-Z]/.test(clean),punctuation=/[.!?]["']?$/.test(clean),length=tokens.length>=10;
 const contextWords=[...current.synonyms,...current.antonyms,...current.definition.toLowerCase().split(/\W+/).filter(w=>w.length>5)];
 const context=contextWords.some(w=>lower.includes(w.toLowerCase()))||/\b(because|although|while|when|so that|which|who|despite|however|therefore)\b/.test(lower);
 return{hasWord,capital,punctuation,length,context,wordCount:tokens.length}
}
function checkSentence(){
 attempts.sentence++;const text=$("sentence").value;sentenceChecks=analyseSentence(text);
 const failed=[];
 if(!sentenceChecks.hasWord)failed.push(`include the exact word “${current.word}”`);
 if(!sentenceChecks.capital)failed.push("begin with a capital letter");
 if(!sentenceChecks.punctuation)failed.push("finish with punctuation");
 if(!sentenceChecks.length)failed.push(`write at least 10 words (currently ${sentenceChecks.wordCount})`);
 if(!sentenceChecks.context)failed.push("add a context clue or complex connector showing the meaning");
 if(failed.length){setFeedback("sentenceFeedback",false,"Please improve your sentence: "+failed.join("; ")+".");return}
 state.sentence=true;$("checkSentence").disabled=true;setFeedback("sentenceFeedback",true,"Strong sentence — it is complete and gives enough context to show the word’s meaning.");updateProgress()
}
function checkMorph(){
 attempts.morph++;
 if(selectedMorph===null){setFeedback("morphFeedback",false,"Choose an answer first.");return}
 if(selectedMorph!==current.morph_correct){setFeedback("morphFeedback",false,"That is not the correct word structure. Use the origin and morpheme clues, then try again.");return}
 state.morph=true;$("checkMorph").disabled=true;setFeedback("morphFeedback",true,"Correct — you used the word-part clues successfully.");updateProgress()
}
function updateProgress(){
 const done=Object.values(state).filter(Boolean).length;$("progressText").textContent=`${done} / 3`;$("progressBar").style.width=`${done/3*100}%`;
 if(done===3){$("finishQuest").disabled=false;$("finishQuest").classList.add("ready");$("finishQuest").textContent="🌟 Save today’s completed Word Quest"}
}
async function finish(){
 if(saving||!Object.values(state).every(Boolean))return;saving=true;$("finishQuest").disabled=true;$("saveStatus").textContent="Saving…";
 const activityName=`Word Quest: ${current.word}`;
 const payload={
  student_id:student.id,app_id:appRecord.id,activity_id:null,activity_name:activityName,stage:3,
  score:3,max_score:3,attempted_answers:3,correct_answers:3,
  strengths:["synonyms and antonyms","sentence construction","morphology"],
  needs_support:Object.entries(attempts).filter(([k,v])=>v>1).map(([k])=>k),
  response_data:{
   activity_key:"word-quest-daily",activity_name:activityName,word:current.word,definition:current.definition,
   modules:{matching:{completed:state.match,attempts:attempts.match,selected_synonyms:[...selectedSyn],selected_antonyms:[...selectedAnt]},
   sentence:{completed:state.sentence,attempts:attempts.sentence,text:$("sentence").value.trim(),checks:sentenceChecks},
   morphology:{completed:state.morph,attempts:attempts.morph,selected_option:selectedMorph,correct_option:current.morph_correct}},
   total_attempts:attempts.match+attempts.sentence+attempts.morph
  },completed_at:new Date().toISOString()
 };
 const{error}=await db.from("student_results").insert(payload);
 if(error){console.error(error);saving=false;$("finishQuest").disabled=false;$("saveStatus").textContent=`Save failed: ${error.message}. Please show your teacher.`;return}
 $("questView").classList.add("hidden");$("resultView").classList.remove("hidden");
 $("resultMessage").textContent=`${student.first_name} completed “${current.word}”. The sentence and module results were sent to the teacher dashboard.`;
 $("resultStats").innerHTML=`<div><small>Modules</small><b>3/3</b></div><div><small>Match attempts</small><b>${attempts.match}</b></div><div><small>Sentence attempts</small><b>${attempts.sentence}</b></div><div><small>Morphology attempts</small><b>${attempts.morph}</b></div>`
}
$("checkMatch").onclick=checkMatch;$("checkSentence").onclick=checkSentence;$("checkMorph").onclick=checkMorph;$("finishQuest").onclick=finish;
$("speakWord").onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(current.word);u.lang="en-AU";u.rate=.85;speechSynthesis.speak(u)};
$("changeStudent").onclick=()=>{student=null;$("questView").classList.add("hidden");$("studentView").classList.remove("hidden")};
$("anotherWord").onclick=()=>{offset++;$("resultView").classList.add("hidden");$("questView").classList.remove("hidden");loadWord()};
init();