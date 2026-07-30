# Word Quest fixed v2

This rebuild uses the shared Supabase project and the existing `students`, `apps` and `student_results` tables.

## Fixes

- Loads real student UUIDs from `students`
- Uses the shared Supabase project
- Saves to `student_results`
- Includes required top-level `activity_name`
- Does not depend on nonexistent `words` or `student_activities` tables
- Correctly checks synonym and antonym choices
- Correctly checks the morphology answer
- Requires a meaningful student-written sentence
- Records the full sentence, checks and number of attempts for the teacher dashboard

## Sentence requirements

The sentence must:
- include the exact target word
- begin with a capital letter
- end with punctuation
- contain at least 10 words
- include a context clue or complex connector to show meaning

## Setup

Run `wordquest-setup.sql` once in Supabase, then upload:

- index.html
- app.js
- words.js
- styles.css
- README.md

to the Word Quest GitHub repository. Vercel framework preset: Other. No build command.
