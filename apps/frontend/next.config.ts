import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    typedRoutes: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "cdn.insightx.ai" },
    ],
  },
  env: {
    NEXT_PUBLIC_APP_VERSION: process.env.APP_VERSION ?? "0.1.0",
  },
};

export default nextConfig;
