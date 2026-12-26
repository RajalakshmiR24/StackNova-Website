import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["*.devtunnels.ms", "*.inc1.devtunnels.ms"],
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
};

export default nextConfig;

