import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@printforge/shared"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
