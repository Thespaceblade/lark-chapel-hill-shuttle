import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Standalone output keeps the Azure Static Web Apps deploy under its size limit.
  output: "standalone",
};

export default nextConfig;
