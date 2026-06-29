import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    unoptimized: true,   // remove this line once you deploy to Vercel
  },
};
export default nextConfig;
