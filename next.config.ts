import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  ...(isProd ? { output: "export" } : {}),
  images: {
    unoptimized: true,
  },
  ...(!isProd
    ? {
        async rewrites() {
          return [
            { source: "/privacy.html", destination: "/privacy" },
            { source: "/terms.html", destination: "/terms" },
            { source: "/eula.html", destination: "/eula" },
            { source: "/billing-return.html", destination: "/billing-return" },
          ];
        },
      }
    : {}),
};

export default nextConfig;
