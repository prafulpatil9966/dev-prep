import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export: no server, no backend, deployable anywhere, and
  // predictable output for the service worker to precache.
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
