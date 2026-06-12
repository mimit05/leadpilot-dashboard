import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['168.144.150.53'],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
};

export default nextConfig;