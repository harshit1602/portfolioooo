import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  /* The whole stylesheet is about 10 KB, so shipping it inside the HTML removes a render
     blocking round trip on mobile. */
  experimental: { inlineCss: true },
};

export default nextConfig;
