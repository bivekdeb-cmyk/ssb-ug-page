import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the curriculum's scroll and animation effects expect a single mount
  reactStrictMode: false,
  experimental: {
    // build from scratch every time: Turbopack's build cache (on by default in Next 16, restored by Vercel
    // between deploys) went stale and broke next/font's Google font imports
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
