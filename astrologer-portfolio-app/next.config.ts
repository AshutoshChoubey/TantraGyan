import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/astrologer-ashutosh-kumar-chaubey",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
