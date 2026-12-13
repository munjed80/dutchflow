# Launch experience

The B1 foundation is discoverable from the homepage and dashboard but is not a full B1 course. The theme selector offers system, light and dark preferences stored in the browser. Shared learning surfaces have initial dark styling; manual contrast and device QA remain necessary.

The service worker precaches only the public static offline reader, fallback and icon; hashed Next static assets may be cached on demand. No application HTML, account pages or API responses are stored by the worker. The reader offers the four introductory B1 texts without audio, grading or progress changes. Offline availability depends on successful worker activation and browser storage retention. The library status verifies the current cache. This is not full offline course support.

Set NEXT_PUBLIC_SITE_URL to the deployed HTTPS origin at build time to generate the sitemap; no domain is assumed. The robots file excludes account and progress routes from crawling, not from access. Before launch verify real mobile installation, audio, dark contrast, offline behavior, actual Cloudflare Free limits and search indexing. No deployment or paid infrastructure is enabled by this change.

## Expanded offline course
The standalone reader is generated from canonical lesson JSON during npm run build (also used by the deployment build). Includes A1/A2 phrases, grammar and self-check questions, plus introductory B1 texts. No audio, account sync or scored progress. Cache v3 replaces the previous public reader; existing learning storage is untouched.
