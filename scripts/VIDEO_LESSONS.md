# Video lessons
Keep the library limited to teacher-approved videos. Present links and precise time ranges to the teacher for approval before writing tasks. Choose natural Dutch speech with no burned-in/on-screen subtitles; optional player captions are desirable and the first listening pass must be without captions. The first approved pilot is late A2 (Rijksoverheid, 0:00–1:14).
Add one record to VIDEO_LESSONS in video-lessons-data.js for each reviewed lesson.
Use an embeddable, legitimately published YouTube video; do not download/rehost it.
Use transcriptAllowed only with permission to reproduce the transcript. Otherwise
leave transcript empty and rely on the official player captions. Use original tasks.
Content is Dutch except translated descriptions, word meanings and explanations.

Record:
- id: stable lowercase slug, not "preview"; published: true only after teacher review
- title: Dutch string; level: A1/A2/B1/B2; topic: key in VIDEO_TOPICS
- grammar: array of VIDEO_GRAMMAR keys; minutes: optional estimated total lesson time (not used by the video-duration filter)
- youtube: exactly 11-character video ID; start and end: required integer seconds (absolute positions in the original YouTube video; choose a short fragment, typically 1–5 minutes); description: {nl,ru,uk,en}
- background: Dutch introduction; warmup: Dutch open questions
- vocabulary: [{term, meanings:{nl,ru,uk,en}, example}]
- questions, review, grammarExercises, sentences: arrays of exercises
  * choice / multi: {type:"choice" or "multi", prompt, options:[...], correct:[indices], explanation:{nl,ru,uk,en}}
  * input: {type:"input", prompt, answers:[accepted strings], explanation:{nl,ru,uk,en}}
  * model: {type:"model", prompt, answers:[model sentences], explanation:{nl,ru,uk,en}}
- repeat: [{start: integer seconds within the main video range, end: integer seconds within that range, text: optional authorized short phrase}]
- discussion: Dutch open questions
- transcriptAllowed: boolean; transcript: authorized Dutch text or empty. Include a verified full transcript inside the lesson whenever authorized (from captions, publisher transcript, or an authorized transcription). Otherwise prepare an original Dutch learning summary in transcriptSummary, clearly labeled as a paraphrase; do not copy unavailable or unlicensed transcripts. The Text section opens the reading directly, with no second reveal or external visit required.
- publisher and sourceUrl for attribution; in the first lesson, Rijksoverheid.nl has a CC0 text policy (https://www.rijksoverheid.nl/service/copyright). The video is embedded, not rehosted. Verify rights and attribution separately for future lessons.

Do not change published exercise ordering without versioning the lesson ID: local
answers are keyed by lesson ID and exercise position.
After content review, increment the video-lessons-data.js cache version in
scripts/build_pages.py and tests/site-meta.cjs and regenerate pages. Run the
smoke, metadata, and learning tests; check playback manually for each approved
video (captions, embed availability, and accurate clip boundaries).

Layout: one automatically loaded privacy-enhanced YouTube embed, playback still started by the learner; collapsible lesson sections. Repeat clips are temporarily hidden because YouTube's approximate seek did not reliably isolate the requested phrase. Preserve their timing metadata for future authorized, accurately clipped audio.

Optional teacher submissions are separate from anonymous placement-test analytics. A learner supplies a recognizable name or alias and explicitly submits a snapshot of answered tasks. New submissions are independent; only approved administrators can read them or mark them reviewed. No signup and no student contact details required.
