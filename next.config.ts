import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // optional (keeps images simple)
  },
  trailingSlash: true, // optional
};

export default nextConfig;