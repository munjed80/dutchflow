# Cloudflare Workers deployment

DutchFlow targets a free, guest-only deployment with no VPS, database, SMTP, paid AI or checkout. Use Workers rather than a static Pages export because placement and KNM grading require POST routes. OpenNext adapts the existing Next.js application. The original Node deployment remains available during migration.

In Cloudflare Workers & Pages, import the GitHub repository, select main, set the build command to `bash scripts/cloudflare-build.sh` and deploy command to `npx --no-install opennextjs-cloudflare deploy`. Set Node.js 24 in the build environment. Do not configure database or authentication secrets. Keep the Worker on the Free plan. The configuration forces guest-only mode even if account environment variables exist.

Locally, run the build script and then `npx --no-install wrangler deploy --dry-run` to validate packaging. The CI job performs these steps without account credentials. Adapter dependencies are installed separately from the application lockfile; Wrangler major version is selected at build time. Pin the resolved toolchain in a dedicated lockfile after the first validated build.

Before migrating the public domain, verify homepage, lesson audio, placement A1/A2, KNM grading, guest progress, mobile layout and actual Worker CPU/bundle limits in a preview deployment. The free plan has finite limits and suitability must be confirmed empirically. If the generated Worker exceeds the free limits, reduce server dependencies or adopt a static frontend with a small grading Worker rather than switching to a paid plan. No automatic production deployment is enabled by this PR.

See [release handover](RELEASE_HANDOVER.md) for the final deployment checklist. The public domain is optional; use the assigned workers.dev hostname first. Set NEXT_PUBLIC_SITE_URL to that origin at build time for sitemap generation.
