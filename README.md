# DutchFlow

An Arabic-first Dutch learning website built with Next.js and TypeScript. The long-term model is free lessons and optional full practice-exam attempts at **€4.95 each**. DutchFlow is independent and does not issue official Dutch-language certificates.

Eight A2 units are now available as an authored preview: forty-eight lessons on recent activities, work coordination, housing/services, appointments/follow-up, shopping/choices, school/local messages, travel/plans, and social experiences/invitations, plus reading, listening, writing and guided interaction. Use the level links on `/learn` or open `/a2`. A1 and A2 progress have separate totals; existing A1 URLs and progress are preserved. All 48 lessons include contextual language depth. Eight new linked readings, guided conversations and retrieval sets extend communication beyond rescheduling. Earlier coverage/editorial audits and the new internal expansion review are documented; real recorded audio, independent review and learner observation remain pending. See [the current A2 inventory and communication expansion](docs/A2_COMMUNICATION_EXPANSION.md).

Four additional [A2 newcomer applications](docs/A2_NEWCOMERS.md) at `/a2-newcomers` add municipal-letter, digital-help, language-school and volunteering situations: 32 evidenced questions, eight writing tasks, eight partner role-plays, 24 vocabulary/form notes and twelve help phrases. Each uses fictional organisations and procedures, with bilingual preparation and targeted lesson review. They do not add lesson completion or official-service claims.

[The mobile A2 learning path](docs/A2_MOBILE_WEB.md) now puts the next lesson first, offers a numbered unit index and on-demand practice, and supplies mobile bottom navigation within A2. Four additional linked readings and guided dialogues bring the separate libraries to 28 texts / 136 questions and 28 scenarios / 120 turns. Core lesson identities, completion and audio inventory stay unchanged.

## KNM knowledge pathway

`/knm` adds 48 bilingual lessons, 449 original questions and twelve timed practice forms with eight original illustrated contexts across the eight official KNM themes, mapped to 78 knowledge objectives in the revision effective 1 July 2025. Sixteen expanded application lessons provide 192 knowledge points/questions, 128 vocabulary entries and sixteen bilingual dialogues. Four comprehensive forms cover the first 40 lessons; four extended forms collectively cover all 48, including both application lessons per theme in every form. The first eight forms retain their question selections. Progress and mistake review are isolated from A1/A2 and support guests or optional accounts. Review can be scoped by theme in short 5/10/20-question sessions, with linked lesson context and next-step progress actions. Run the existing migration command to apply `002_knm_progress.sql`. Read [the KNM source, exam-format and persistence details](docs/KNM.md); these are original training materials, not official DUO questions or results.

## Run locally

Requires Node.js 24 (also used in CI).

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Current learning experience

- Arabic RTL landing page and 53 introductory A1 lessons in four ordered modules. The catalogue includes 343 Dutch phrases, Arabic meanings, learning goals, short dialogues, a grammar note per lesson, and 192 graded questions.
- A `/curriculum` map links ten thematic goals to available resources and shows remaining work. All 53 lessons include 338 vocabulary/form notes and 116 original-response tasks with optional models and self-review questions. A rescheduling task includes a complete letter with a greeting, a new proposed time and a signature. These tasks are ungraded and temporary; see [A1 plan and readiness gates](docs/A1_CURRICULUM.md).
- A free `/scenarios` library adds ten guided text situations, 40 dialogue turns and ten new writing tasks across all ten thematic units. Choose a response, review specific feedback, continue the exchange and write with changed details. Linked from lessons and curriculum; attempts are temporary and do not grant completion or assess speaking. See [scenario behavior and authoring](docs/SCENARIOS.md).
- Search lessons in Arabic or Dutch, filter by module, continue with the first unfinished lesson, and browse previous/next lessons freely. Skill resources are grouped below the next lesson; an in-page contents list jumps to lesson sections without losing current answers. Loading/failure states keep lessons available and offer progress retry. See [learning UX](docs/LEARNING_UX.md).
- Free listening practice for every lesson at `/learn/[slug]/listening`: hear each phrase, choose its Arabic meaning, and review feedback. Text-assisted answers are reported separately and never award lesson completion. See [listening and playback details](docs/LISTENING.md).
- Free guided writing for every lesson at `/learn/[slug]/writing`: recall the lesson sentence from its Arabic meaning, compare highlighted word differences, and rewrite. Results retain the first attempt and separate text help; answers are not saved and never award completion. This compares the lesson wording, not arbitrary translations or general Dutch proficiency. See [writing details](docs/WRITING.md).
- A free `/review` list collects explicitly selected phrases from lessons or training summaries. Filter by lesson and recall up to ten phrases per session, then repeat those you rated as difficult. Only phrase IDs are saved in the browser, shared by its users and separate from accounts; no answers/scores or completion are saved by this feature. See [review behavior and storage limits](docs/REVIEW.md).
- A free `/reading` library adds twenty-seven original everyday texts, 141 contextual vocabulary notes, twenty-seven grammar explanations, and 90 comprehension questions with passage evidence. Arabic translations can be revealed for help. Relevant lessons link to these texts. Guided practice results are not saved and do not certify a level; independent language review remains pending. See [reading content and authoring](docs/READING.md).
- Device speech synthesis for Dutch listening, with normal and slower playback. Playback requires an available Dutch device voice when a stored MP3 is absent; it reports errors instead of selecting an unrelated language. Device voice quality and availability vary; this is a temporary fallback until recorded audio is generated.
- Guest progress stays in the current browser. Optional email-link accounts store progress in PostgreSQL across devices. The account page offers explicit import of existing guest completions; account data is never copied into guest storage. Failed cloud saves show a retry action. See [account setup](docs/ACCOUNTS.md) to enable this feature.
- A free 16-question starting-point check at `/placement`, with server grading, corrections, a breakdown across vocabulary/sentence structure/reading, and up to three lesson recommendations. Answers can be resumed in the same browser tab; no account or database is required. This is not a validated CEFR placement test. See [starting-point check details](docs/PLACEMENT.md).
- Three free example exam questions and a clearly labelled **€4.95** future full-exam offer. Payment and full paid exams are **not enabled**. No money is collected.

The A1 lesson content lives in `src/data/lessons.json`, and ordered modules live in `src/data/modules.json`; A2 uses separate `a2-*.json` banks. Each phrase has a globally unique ID; the audio script and playback manifest use those IDs. The authored A1 scope and internal editorial passes are complete; recorded release and independent educator/learner validation remain open. See [content authoring guidance](docs/CONTENT_AUTHORING.md) before adding or reordering lessons.

## Integrated A1 practice

- `/a1-practice` supplies ten unit reviews and a cumulative free review: 11 new reading sources, 11 short connected listening passages, 90 evidenced questions, 22 writing tasks and 22 oral/partner tasks with examples and self-review criteria. These sources are separate from the 27 reading-library texts.
- `/grammar` collects the 53 lesson grammar notes plus four foundation tables for verbs, questions, noun plurals and pronouns/possession. `/pronunciation` supplies 13 sound/alphabet drills.
- A fictional travel timetable and accessible route map support practical interpretation. Listening questions unlock only after full playback or explicit text help; retry after seeing evidence is marked assisted. All attempts stay in memory and grant no completion or proficiency score.

- `/a2-practice/final-review` adds a cumulative A2 transfer review across all eight units: a practical written notice, a later public-announcement update, evidence-backed current-vs-superseded comprehension, relay writing to a third person, and partner negotiation. It is free practice, not a CEFR score or certificate.
- The audio inventory includes the unchanged A1 bank (343 lesson phrases, 11 passages and 13 drills: 1,468 variants) plus 384 A2 lesson phrases and thirteen passages (1,588 variants): **3,056 variants planned, zero approved MP3s in the repository**. Use `--level=A1` to continue only the existing recordings. Missing Dutch device voices have explicit text-help fallback. See [A1 scope and remaining release gates](docs/A1_COMPLETION.md).

The free `/a2-recycling` library offers sixteen cross-unit reviews with 32 retrieval/transformation tasks, optional models and source-lesson help. Answers are temporary and ungraded; no completion or proficiency score is awarded.

The `/a2` map groups each unit’s lessons, reading, guided conversation, integrated practice and cross-unit retrieval. A progress-aware suggestion resumes the first unfinished lesson or points to the final review after all 48 lessons. It does not track practice mastery. See [study-path behavior](docs/A2_STUDY_PATH.md).

## Validation

```bash
npm run content:check
npm test
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

The content checks catch duplicate audio IDs, broken dialogue references, invalid answer keys, missing goals or grammar, and invalid starting-point question/lesson links before publication. Browser tests cover search/filtering, existing progress, quiz completion and retries, lesson navigation, all 53 lesson routes, and mobile overflow. Playwright starts the production server, an isolated SMTP inbox, and an in-memory PGlite database automatically; build first. Account tests cover actual email links, expiry/replay, origin checks, rate limits, import, cross-device isolation, sign-out, and failed-save recovery. GitHub Actions uses PostgreSQL 17 for the same tests on each PR. No real emails are sent. Listening tests cover all 343 phrases, text assistance, playback completion/cancellation/errors, stale events, and route changes using controlled media/speech events; they do not verify real voice quality. Starting-point tests cover partial drafts, answer changes, failed-submit retry, grading, unknown answers, malformed requests, stale revisions, recommended lessons, and exclusion of answer explanations from initial HTML/client assets.

Writing validation additionally covers all 343 phrases, spelling/normalization boundaries, missing/repeated/reordered words, first-attempt results, help/retries, review lists, navigation reset, input limits, and mobile layout with long answers.

Review tests cover validated phrase IDs, explicit additions from lessons and both summaries, ten-card sessions, self-ratings, filtering/removal/reset, unchanged progress, malformed data, failed writes and retry, sequential tab updates, and mobile layout.

Reading validation checks lesson links, vocabulary excerpts, grammar examples, question identifiers/options, and evidence quoted from each passage. Browser tests cover all reading routes, translations, feedback/regrading, resets, mobile layout, and completion isolation. Structural validation does not replace qualified linguistic review.

## Generate reusable Dutch audio

The Azure Speech pipeline generates two Dutch voices at normal/slow speed. It uses content fingerprints, verified cache entries and explicit listening approval before playback URLs are published. No real MP3s have been generated yet; credentials are not configured.

```bash
npm run audio:generate -- --dry-run
npm run audio:check
```

Follow [generation, review and release instructions](docs/AUDIO_PRODUCTION.md). The strict recorded-audio release check (`npm run audio:check -- --require-complete`) intentionally fails until the whole bank is generated and reviewed.

## Roadmap

1. Review and complete the A1 units using [the curriculum readiness gates](docs/A1_CURRICULUM.md). The PR #21 enrichment editorial review is complete; see [the review ledger](docs/A1_ENRICHMENT_REVIEW.md). Owner-managed recorded audio and independent educator/learner validation remain open. The remaining A2 plan lives in [docs/A2_CURRICULUM.md](docs/A2_CURRICULUM.md).
2. Generate and review the audio. Add a content authoring workflow and audio quality checks.
3. Configure production PostgreSQL and SMTP, verify delivery and backups, and add account export/deletion and a published privacy policy before public launch.
4. **Deferred by the owner until A1 and audio are ready:** build secure paid practice exams: authenticated purchases, one €4.95 attempt per payment, server-side scoring, provider webhooks, receipts, and clear retry/refund handling. Do not unlock an exam based on a browser redirect alone.
5. Add result breakdowns and revision recommendations. Keep all standard lessons free.

## Vocabulary lookup

The free `/vocabulary` library searches authored lesson vocabulary in Arabic or Dutch, including plural/conjugated forms and example translations. Filter by type and module, listen to an example sentence, or explicitly save it to browser-local review. Repeated terms keep their lesson context. This does not award completion or claim dictionary/CEFR completeness. See [vocabulary behavior and validation](docs/VOCABULARY.md).

See `CLAUDE.md` for project continuity and contribution guidance.

See [September editorial review and remaining gaps](docs/A1_REVIEW_2026-09.md).

## Cloudflare guest-only deployment

See [Cloudflare deployment](docs/CLOUDFLARE.md) for the free Workers deployment path. No account, payment or VPS is required.
