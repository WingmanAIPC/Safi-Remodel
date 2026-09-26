import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // Every asset in /public is pre-sized and compressed, so skip the optimizer
  // (some privacy browsers block /_next/image and leave images blank).
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      // Room for a 10 MB résumé plus multipart overhead.
      bodySizeLimit: "11mb",
    },
  },
};

export default nextConfig;
