#!/usr/bin/env bash
set -euo pipefail
# Keep the normal application lockfile unchanged; the adapter is isolated to the deployment build.
npm ci
npm install --no-save --package-lock=false @opennextjs/cloudflare@1.20.3 wrangler@4
export DUTCHFLOW_GUEST_ONLY=true
# Generate the adapter config after installing its dependencies, avoiding imports in normal Node CI.
printf '%s\n' 'import { defineCloudflareConfig } from "@opennextjs/cloudflare";' 'export default defineCloudflareConfig();' > open-next.config.ts
node scripts/generate-offline-reader.mjs
npx --no-install opennextjs-cloudflare build
