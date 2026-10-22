import type { NextConfig } from "next";
import { canonicalRedirects } from "./lib/legacy-redirects";
import { APEX_REDIRECT_HOSTS, CANONICAL_HOST } from "./lib/site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Own the slash redirect so /product-gp8000/ can 308 straight to the new
  // page instead of stopping at /product-gp8000 first.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return canonicalRedirects();
  },
  async headers() {
    const robots = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    const missing = [CANONICAL_HOST, ...APEX_REDIRECT_HOSTS].map((host) => ({
      type: "host" as const,
      value: host,
    }));
    return [
      { source: "/", missing, headers: robots },
      { source: "/:path*", missing, headers: robots },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
