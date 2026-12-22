# Nederlandse Les — NT2 Niveautest

Static multilingual (NL/RU/UA/EN) adaptive placement test, A1–B2, hosted on GitHub Pages.

## Independent level tests and SEO pages
- The original adaptive A1–B2 placement test is unchanged. Choose A1, A2, B1 or B2 directly at `test/<level>/` (all four languages) for exactly 20 questions from the same rotating bank. The report evaluates only that level; it does not infer a lower/higher overall CEFR level. Independent progress is saved separately and excluded from the existing adaptive-test analytics, avoiding incompatible or misleading aggregate results.
- Stable localized routes: `videos/` and one route per published video; `grammar/` with six topics and answer reveals; `woorden/a1/` and `woorden/a2/` with examples and vocabulary practice. The original query-param dictionary, practice and video links still work.
- The initial test page loads the vocabulary packs and video lesson dataset on demand instead of eagerly. Existing test questions, audio, reports, word storage and video learning progress are preserved.
- Regenerate the 116 localized pages and sitemap with `python3 scripts/build_pages.py` (Node.js is needed to read the existing video/vocabulary datasets). This does not alter the question bank.
- Run `node tests/smoke.cjs && node tests/site-meta.cjs && node tests/learning.cjs`. For optional browser checks use `node tests/seo-modes.cjs` with a local server and Playwright Chromium installed.

## Version 3.0
- Original 80 questions, eight reading texts and eight original MP3 recordings preserved. Audio is loaded only as needed (`preload="none"`).
- Each level has 20 questions: 15–20 correct advances automatically (or finishes B2), 10–14 correct allows one retry (now using a different parallel form), 0–9 ends the test. A retry must reach 15/20 to advance. No correct answers are revealed until the test finishes.
- Estimated level is the highest completed passing level; incomplete attempts contribute only answered questions to the competency breakdown, not a passed level. The overall competency chart uses each level's last attempt. Both attempts remain in the detailed error analysis.
- 60-minute active time budget; hidden/closed pages and paused tests do not consume time. Test state is stored in this browser (localStorage); no learner account; statistics in v4.1 are optional.
- Report includes per-level scores, skill breakdowns, explanations and targeted practice recommendations. The PDF button opens the browser's print/save-as-PDF dialog; sharing sends the summary (not the full answer history).
- Speaking and writing are not assessed; the result is not an official certificate.

Serve the repository with any static HTTP server, e.g. `python3 -m http.server 8000`. No build step or external runtime dependencies.

Run dependency-free logic and rendering smoke tests with `node tests/smoke.cjs`.

## Parallel forms (4.0 question bank)
- The bank contains 240 items: the original 80 plus two parallel versions of each item.
- Each attempt presents 20 items at a level. The forms rotate independently for each level (1 → 2 → 3 → 1) on new starts and retries, on the same browser.
- A saved or re-opened attempt retains its selected form, answers and timer; version 3 saved states migrate as original-form attempts.
- Grammar and vocabulary test the same concepts; reading uses the same texts with rephrased or source-supported alternative questions; listening uses the same recordings with paraphrased questions.
- Correct answer keys are stored per form. The report uses the actual administered question and its explanation in NL/RU/UA/EN.
- The parallel forms are content-matched, not statistically calibrated. Centralized analytics are provided by the optional v4.1 module.


## Private analytics (4.1)
- The learner does not sign in. The new-test consent checkbox defaults to off; students may opt in before starting or explicitly send their result afterward. Only finalized runs with at least one answer are recorded; legacy saved runs have no analytics identifier.
- The minimal submission contains a per-run random UUID (for duplicate prevention), active seconds, completion reason and per-question correctness/unknown marks for each attempt, tied to the level and parallel form. No learner name, email, selected incorrect answer, free text, fingerprint or reusable device identifier is collected by the application. Infrastructure may retain network logs independently.
- Dashboard: `admin.html`. It displays aggregate submitted runs (not distinct persons), estimated level distribution, ordinal average and median, competencies, topics, per-item error counts and rates, and variant comparison, with period filters and CSV export.
- Apply `analytics/schema.sql` as a migration in a dedicated Supabase project. Configure the administrator's confirmed email privately in `nl_analytics_private.admins`. Add only the project's public URL and publishable browser key to `analytics-config.js`; never commit the service role key or the administrator's email/password.
- RLS and explicit grants prevent public reads or edits; only validated submissions may be inserted by anonymous visitors. The admin role is determined by the private allowlist and confirmed account identity. Voluntary and self-reported browser submissions are not representative of all visitors and are not tamper-proof.

## V5.0 — Learning diagnostic
- Home screen highlights the personal learning report and displays a separate illustrative feedback example (not a test question).
- Every item has a variant-specific answer explanation plus a reviewed concept-level rule or comprehension strategy in NL/RU/UK/EN, and one or more original Dutch practice examples. Examples for listening/reading are practice material, not quotations/transcripts.
- The report prioritises observed practice topics using only answered items in the latest attempt at each level, reports actual errors/denominators and labels single-item evidence. Detailed errors are grouped by competency and topic, with level/form/attempt per item, optional re-reading/re-listening, competency filter, and print/PDF.
- Reviewed the written stems, alternatives and answer rationales of all three forms; minor clarifications were applied while retaining the correct-answer index and stable topic/level/form/item ID. Original source texts and recordings were not altered. Listening answers were reviewed against the previously recorded answer rationales; this is not an independent audio transcription. Level placement and equivalence remain indicative, not externally or psychometrically validated. Reference: Council of Europe CEFR tests and examinations guidance (https://www.coe.int/en/web/common-european-framework-reference-languages/tests-and-examinations).
- Anonymous question feedback sends only a randomly generated report ID, level, variant, item index, reason code and interface language. No learner identity, free text, or run ID is collected. The authenticated admin dashboard groups reports by question, reason and language and respects its date filters. Apply `analytics/feedback.sql` as a migration in the same project before deploying.
- Run `node tests/smoke.cjs` and `node tests/learning.cjs` for regression and security-boundary client tests.

## V6.0 — shareable introduction and methodology
- The original address remains the default entry point; localized entry pages are `nl/`, `uk/` and `en/`. Each has static localized title/description, canonical/alternate links, Open Graph and Twitter metadata, and a 1200×630 original preview card. A sitemap lists the eight public pages. Cached social previews may take time to refresh.
- Methodology pages (`about/` and the three corresponding language routes) work without JavaScript and describe the project, assessment boundaries, adaptive thresholds, optional analytics, and the lack of statistical calibration. Only the project brand is identified.
- An interactive sample report (`?demo=1`) uses invented results and example errors; it never creates or submits an actual assessment, and leaves saved attempts intact.
- Reports have an improved A4 browser print stylesheet and a copy-summary button. Sharing includes the summary and localized public test link; no private result URL is generated.
- Regenerate static pages with `python3 scripts/build_pages.py`; image assets are committed (optional regeneration uses Pillow and the fonts specified by `scripts/build_brand.py`). Run `node tests/site-meta.cjs` to validate routes and metadata.

### Social preview refresh
- New high-contrast, centered 1200×630 baseline JPEG cards with localized titles, descriptions and alt text. The versioned card filenames preserve the existing public test URLs and allow crawlers to fetch fresh images when they re-scrape the pages. Social apps may continue showing cached previews temporarily.
- Open Graph specifies HTTPS image URLs, MIME type and dimensions; the Twitter large-image card uses the same localized asset. The metadata is in static HTML, independent of JavaScript. Regenerate cards with `python3 scripts/build_share.py` and pages with `python3 scripts/build_pages.py`.

### Interface refinement (V6.2)
- Desktop has accessible language segments; smaller screens retain a styled native selector. Language switches preserve answers, audio position, report filter and open explanations.
- Responsive test navigation shows the four level chips first on narrow screens, then a collapsible question map. The original question selection and grading behavior is unchanged.
- The active timer changes to an amber warning below ten minutes; the progress indicator updates in place, and the unknown-answer option is visually separated. The report and demo both support expanding/collapsing all error explanations.
- The main call-to-action includes the accurate maximum duration and no-account information.
- Run the optional browser smoke test with Playwright and its Chromium installation: serve the repository at port 8787, then run `node tests/ui-responsive.cjs`. Set `CHROMIUM_PATH` to a custom installed Chromium executable if needed.

## Site traffic
Separate cookie-free traffic measurement for public HTML routes. No unique visitors, persistent or session IDs, full referrers, IP fields or user profiles. The traffic dashboard counts document page loads and approximate external/direct entrances; reloads and same-site referrals are not new entrances. Native apps may suppress referral data; use `?utm_source=telegram` on published links. Honors DNT/GPC, skips hidden documents. Server network logs may exist independently. Apply `analytics/traffic.sql` before publishing. The same admin authorization protects the separate traffic table; client inserts only page and source. Views can be undercounted or artificially inflated. The existing test result submission stays unchanged.

- Listening tests and audio review include an always-visible direct MP3 link in a new tab; learners can return to their unchanged test if embedded playback fails.

## Voluntary test progress analytics
Apply analytics/test_flow.sql before publishing. The new insert-only flow table records a random per-run code, mode, current level/form/page, answered count and stage for consenting learners. Standalone final results include only marks (correct, wrong, unknown or unanswered), never the selected wrong answer. Old adaptive results remain in their original table; the new dashboard separates all four standalone levels. No events without optional consent; manual result sharing sends only the final snapshot. New progress collection requires new consent, not old result-only consent. The latest seen question is not necessarily the cause of inactivity; estimates exclude unconsenting runs and prior visits.
