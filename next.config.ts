import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Prevent static prerender crashes on Windows OneDrive files */
  output: "standalone",
};

export default nextConfig;
