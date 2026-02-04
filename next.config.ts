import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers를 사용하므로 output: 'export' 제거
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
