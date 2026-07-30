const WORD_BANK = [
  {
    "word": "meticulous",
    "phonetic": "/məˈtɪkjələs/",
    "pos": "adjective",
    "definition": "showing great attention to detail; very careful and precise",
    "synonyms": [
      "careful",
      "thorough"
    ],
    "antonyms": [
      "careless",
      "sloppy"
    ],
    "distractors": [
      "ancient",
      "cheerful",
      "rapid",
      "noisy"
    ],
    "root": "Latin meticulosus, meaning fearful or very careful",
    "morpheme": "-ous means ‘full of’ or ‘having the quality of’",
    "morph_question": "Which word is the adverb form of meticulous?",
    "morph_options": [
      "meticulously",
      "meticulousness",
      "meticulousity",
      "meticulated"
    ],
    "morph_correct": 0,
    "example": "Although the diagram was complicated, Mia was meticulous when labelling every part.",
    "sentence_starter": "Although the task was difficult,"
  },
  {
    "word": "resilient",
    "phonetic": "/rɪˈzɪliənt/",
    "pos": "adjective",
    "definition": "able to recover quickly from difficulty or change",
    "synonyms": [
      "tough",
      "adaptable"
    ],
    "antonyms": [
      "fragile",
      "vulnerable"
    ],
    "distractors": [
      "silent",
      "ordinary",
      "narrow",
      "polite"
    ],
    "root": "Latin resilire, meaning to spring back",
    "morpheme": "re- means ‘back’ and -ent forms an adjective",
    "morph_question": "Which noun is formed from resilient?",
    "morph_options": [
      "resilience",
      "resiliently",
      "resiling",
      "resiliencyful"
    ],
    "morph_correct": 0,
    "example": "The resilient seedlings continued growing after the storm.",
    "sentence_starter": "Even though the team faced several setbacks,"
  },
  {
    "word": "significant",
    "phonetic": "/sɪɡˈnɪfɪkənt/",
    "pos": "adjective",
    "definition": "important or large enough to be noticed",
    "synonyms": [
      "important",
      "meaningful"
    ],
    "antonyms": [
      "minor",
      "insignificant"
    ],
    "distractors": [
      "colourful",
      "distant",
      "gentle",
      "brief"
    ],
    "root": "Latin significare, meaning to indicate or mean",
    "morpheme": "-ant forms an adjective describing a quality",
    "morph_question": "Which word is the noun form of significant?",
    "morph_options": [
      "significance",
      "significantly",
      "signify",
      "significantness"
    ],
    "morph_correct": 0,
    "example": "The discovery was significant because it changed what scientists understood.",
    "sentence_starter": "The evidence was significant because"
  },
  {
    "word": "reluctant",
    "phonetic": "/rɪˈlʌktənt/",
    "pos": "adjective",
    "definition": "unwilling or hesitant to do something",
    "synonyms": [
      "hesitant",
      "unwilling"
    ],
    "antonyms": [
      "eager",
      "willing"
    ],
    "distractors": [
      "massive",
      "careful",
      "distant",
      "cheerful"
    ],
    "root": "Latin reluctari, meaning to struggle against",
    "morpheme": "-ant forms an adjective",
    "morph_question": "Which word is the adverb form of reluctant?",
    "morph_options": [
      "reluctantly",
      "reluctance",
      "reluctation",
      "reluctantness"
    ],
    "morph_correct": 0,
    "example": "Noah was reluctant to speak, although he knew the answer.",
    "sentence_starter": "Although she understood the importance of the task,"
  },
  {
    "word": "inevitable",
    "phonetic": "/ɪnˈevɪtəbəl/",
    "pos": "adjective",
    "definition": "certain to happen; impossible to avoid",
    "synonyms": [
      "unavoidable",
      "certain"
    ],
    "antonyms": [
      "preventable",
      "uncertain"
    ],
    "distractors": [
      "fortunate",
      "flexible",
      "ancient",
      "silent"
    ],
    "root": "Latin inevitabilis, meaning unavoidable",
    "morpheme": "in- means ‘not’ and -able means ‘capable of’",
    "morph_question": "What does the prefix in- mean in inevitable?",
    "morph_options": [
      "not",
      "again",
      "before",
      "together"
    ],
    "morph_correct": 0,
    "example": "With dark clouds gathering, heavy rain seemed inevitable.",
    "sentence_starter": "Because no one had charged the device,"
  },
  {
    "word": "consequence",
    "phonetic": "/ˈkɒnsəkwens/",
    "pos": "noun",
    "definition": "a result or effect of an action or condition",
    "synonyms": [
      "result",
      "outcome"
    ],
    "antonyms": [
      "cause",
      "origin"
    ],
    "distractors": [
      "decision",
      "argument",
      "feature",
      "method"
    ],
    "root": "Latin consequi, meaning to follow",
    "morpheme": "con- means ‘together’ and sequence relates to following",
    "morph_question": "Which word is the adjective form connected to consequence?",
    "morph_options": [
      "consequential",
      "consequently",
      "consequenceful",
      "consequenced"
    ],
    "morph_correct": 0,
    "example": "One consequence of leaving the gate open was that the dog escaped.",
    "sentence_starter": "As a consequence of the sudden storm,"
  },
  {
    "word": "perspective",
    "phonetic": "/pəˈspektɪv/",
    "pos": "noun",
    "definition": "a particular way of viewing or understanding something",
    "synonyms": [
      "viewpoint",
      "outlook"
    ],
    "antonyms": [
      "certainty",
      "fact"
    ],
    "distractors": [
      "movement",
      "location",
      "argument",
      "surface"
    ],
    "root": "Latin perspicere, meaning to look through or examine",
    "morpheme": "per- means ‘through’ and spect relates to seeing",
    "morph_question": "Which root relates to seeing or looking?",
    "morph_options": [
      "spect",
      "port",
      "scrib",
      "aud"
    ],
    "morph_correct": 0,
    "example": "Reading the diary gave us a different perspective on the event.",
    "sentence_starter": "From the explorer’s perspective,"
  },
  {
    "word": "transform",
    "phonetic": "/trænsˈfɔːm/",
    "pos": "verb",
    "definition": "to change something greatly in form or appearance",
    "synonyms": [
      "change",
      "convert"
    ],
    "antonyms": [
      "preserve",
      "maintain"
    ],
    "distractors": [
      "observe",
      "collect",
      "compare",
      "measure"
    ],
    "root": "Latin transformare, meaning to change shape",
    "morpheme": "trans- means ‘across’ or ‘beyond’",
    "morph_question": "Which noun is formed from transform?",
    "morph_options": [
      "transformation",
      "transformingly",
      "transformal",
      "transformedness"
    ],
    "morph_correct": 0,
    "example": "The new garden project will transform the empty courtyard.",
    "sentence_starter": "Over several months, the community project"
  },
  {
    "word": "justify",
    "phonetic": "/ˈdʒʌstɪfaɪ/",
    "pos": "verb",
    "definition": "to give reasons or evidence showing that something is reasonable",
    "synonyms": [
      "defend",
      "explain"
    ],
    "antonyms": [
      "condemn",
      "disprove"
    ],
    "distractors": [
      "repeat",
      "imagine",
      "combine",
      "observe"
    ],
    "root": "Latin justificare, meaning to make right",
    "morpheme": "-ify means ‘to make’ or ‘to cause’",
    "morph_question": "Which noun is formed from justify?",
    "morph_options": [
      "justification",
      "justifyingly",
      "justifiedness",
      "justment"
    ],
    "morph_correct": 0,
    "example": "You must justify your opinion with evidence from the text.",
    "sentence_starter": "To justify her decision,"
  },
  {
    "word": "contrast",
    "phonetic": "/ˈkɒntrɑːst/",
    "pos": "verb or noun",
    "definition": "to compare in order to show differences",
    "synonyms": [
      "differentiate",
      "oppose"
    ],
    "antonyms": [
      "match",
      "resemble"
    ],
    "distractors": [
      "predict",
      "describe",
      "calculate",
      "announce"
    ],
    "root": "Latin contrastare, meaning to stand against",
    "morpheme": "contra- means ‘against’",
    "morph_question": "What does the prefix contra- suggest?",
    "morph_options": [
      "against",
      "under",
      "before",
      "many"
    ],
    "morph_correct": 0,
    "example": "The author contrasts the quiet village with the busy city.",
    "sentence_starter": "In contrast to the first character,"
  },
  {
    "word": "elaborate",
    "phonetic": "/ɪˈlæbərət/",
    "pos": "adjective or verb",
    "definition": "detailed and carefully developed; or to explain in more detail",
    "synonyms": [
      "detailed",
      "expand"
    ],
    "antonyms": [
      "simple",
      "summarise"
    ],
    "distractors": [
      "rapid",
      "narrow",
      "silent",
      "fragile"
    ],
    "root": "Latin elaborare, meaning to work out carefully",
    "morpheme": "e- can mean ‘out’ and labor relates to work",
    "morph_question": "Which sentence uses elaborate as a verb?",
    "morph_options": [
      "Please elaborate on your answer.",
      "The costume was elaborate.",
      "It was an elaborate design.",
      "Her elaborate artwork won."
    ],
    "morph_correct": 0,
    "example": "The student was asked to elaborate on her explanation.",
    "sentence_starter": "When the teacher asked him to elaborate,"
  },
  {
    "word": "hypothesis",
    "phonetic": "/haɪˈpɒθəsɪs/",
    "pos": "noun",
    "definition": "a proposed explanation that can be tested",
    "synonyms": [
      "prediction",
      "theory"
    ],
    "antonyms": [
      "proof",
      "certainty"
    ],
    "distractors": [
      "measurement",
      "observation",
      "conclusion",
      "instruction"
    ],
    "root": "Greek hypothesis, meaning foundation or supposition",
    "morpheme": "hypo- means ‘under’ and thesis means ‘placing’ or ‘proposition’",
    "morph_question": "What is the plural of hypothesis?",
    "morph_options": [
      "hypotheses",
      "hypothesis’s",
      "hypothesises",
      "hypothesises"
    ],
    "morph_correct": 0,
    "example": "Our hypothesis predicted that the plant in sunlight would grow faster.",
    "sentence_starter": "Before beginning the investigation,"
  },
  {
    "word": "sustainable",
    "phonetic": "/səˈsteɪnəbəl/",
    "pos": "adjective",
    "definition": "able to continue without causing lasting environmental harm",
    "synonyms": [
      "renewable",
      "maintainable"
    ],
    "antonyms": [
      "wasteful",
      "unsustainable"
    ],
    "distractors": [
      "temporary",
      "complex",
      "distant",
      "precise"
    ],
    "root": "Latin sustinere, meaning to hold up or support",
    "morpheme": "-able means ‘capable of’",
    "morph_question": "Which noun is formed from sustainable?",
    "morph_options": [
      "sustainability",
      "sustainably",
      "sustainmently",
      "sustainableness"
    ],
    "morph_correct": 0,
    "example": "The council introduced sustainable ways to reduce waste.",
    "sentence_starter": "To create a more sustainable school,"
  },
  {
    "word": "interpret",
    "phonetic": "/ɪnˈtɜːprət/",
    "pos": "verb",
    "definition": "to explain or understand the meaning of something",
    "synonyms": [
      "explain",
      "understand"
    ],
    "antonyms": [
      "misunderstand",
      "confuse"
    ],
    "distractors": [
      "construct",
      "observe",
      "repeat",
      "calculate"
    ],
    "root": "Latin interpretari, meaning to explain",
    "morpheme": "inter- means ‘between’ or ‘among’",
    "morph_question": "Which noun is formed from interpret?",
    "morph_options": [
      "interpretation",
      "interpretive",
      "interpreterly",
      "interpretment"
    ],
    "morph_correct": 0,
    "example": "Students interpreted the graph before explaining the trend.",
    "sentence_starter": "After examining the evidence,"
  },
  {
    "word": "compassion",
    "phonetic": "/kəmˈpæʃən/",
    "pos": "noun",
    "definition": "sympathy for another person’s suffering and a desire to help",
    "synonyms": [
      "kindness",
      "empathy"
    ],
    "antonyms": [
      "cruelty",
      "indifference"
    ],
    "distractors": [
      "confidence",
      "curiosity",
      "courage",
      "patience"
    ],
    "root": "Latin compati, meaning to suffer with",
    "morpheme": "com- means ‘together’ and passion relates to suffering or strong feeling",
    "morph_question": "Which adjective is formed from compassion?",
    "morph_options": [
      "compassionate",
      "compassionately",
      "compassioning",
      "compassionful"
    ],
    "morph_correct": 0,
    "example": "The class showed compassion by supporting the new student.",
    "sentence_starter": "Because she understood how lonely he felt,"
  }
];
