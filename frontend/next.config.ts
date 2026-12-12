import type { NextConfig } from "next";

const config: NextConfig = {
  rewrites: async () => [
    {
      source: "/api/:path*",
      destination: `${process.env["BACKEND_URL"] ?? "http://localhost:8080"}/api/:path*`,
    },
  ],
};

export default config;
