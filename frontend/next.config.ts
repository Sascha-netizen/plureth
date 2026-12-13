import type { NextConfig } from "next";

const backend = process.env.BACKEND_URL ?? "http://localhost:8000";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {source: "/api/:path*", destination: `${backend}/api/:path*/`},
    ];
  },
};

export default nextConfig;
