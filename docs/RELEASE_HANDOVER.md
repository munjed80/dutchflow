# DutchFlow v1 release handover

## Scope and acceptance
Free Arabic-first Dutch learning, A1 (53 lessons), A2 (48 lessons), KNM (48 lessons), staged placement, adaptive study and local review, independent language/listening/writing practice, self-guided speaking, installable PWA and offline text library. B1 foundation is explicitly introductory. No mandatory account, payment, VPS or paid AI. The public Cloudflare deployment uses guest-only mode.

## Release gate
- Merge only after CI and Cloudflare compatibility are successful on the final commit.
- Create a Free Cloudflare Worker using the main branch and instructions in CLOUDFLARE.md. Use workers.dev if no domain has been purchased.
- Configure NEXT_PUBLIC_SITE_URL to the actual HTTPS origin at build time and rebuild for sitemap discovery.
- Check actual deployment upload and CPU/resource limits. A successful dry run is not proof of runtime eligibility.
- Smoke-test home, A1/A2 lessons, Dutch audio (or honest error), placement A1/A2, KNM grading, adaptive study, dark mode and install/offline library.
- Verify Safari on iPhone and Chrome on Android manually. Check accessibility and contrast. Confirm that no paid plan is activated.
- Publish only after smoke tests pass. Retain the previous deployment for rollback.

## Known limitations
Device Dutch speech synthesis is a fallback; approved recorded audio has not been produced. Exercises and placement are informal practice, not certified CEFR or DUO results. B1 is not a full curriculum. The offline library covers A1/A2 core phrases, grammar and self-check questions plus introductory B1 text, not audio, server grading or synced progress. Guest learning data stays in the browser and can be lost when storage is cleared or evicted. Independent educator review, learner trials and real-device QA remain outstanding. Optional account code is retained for separate deployments, disabled in the target Worker.

## Maintenance
Keep public release scope free. Review content changes, run CI before merge, and rebuild offline content from canonical JSON. Monitor actual Worker limits, regressions and user-reported errors. Do not promise full offline learning, complete B1 or official accreditation. No payment system or additional hosting is required.
