import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PostgreSQL selects its Worker socket adapter at runtime. Include it in
  // standalone tracing for OpenNext, even though guest-only mode never connects.
  ...(process.env.DUTCHFLOW_GUEST_ONLY === "true" ? {
    outputFileTracingIncludes: { "/api/**/*": ["./node_modules/pg-cloudflare/**/*"], "/*": ["./node_modules/pg-cloudflare/**/*"] },
  } : {}),
};

export default nextConfig;
