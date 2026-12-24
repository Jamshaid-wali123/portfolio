import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One worker, so the build also runs on a PC that is low on memory.
  experimental: { cpus: 1 },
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
};

export default nextConfig;
