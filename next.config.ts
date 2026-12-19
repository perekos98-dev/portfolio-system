import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Keystatic signs in to GitHub through 127.0.0.1, so the dev server has to accept it.
  allowedDevOrigins: ["127.0.0.1"],
  // The case pages read these files from disk, so a server function needs them too.
  outputFileTracingIncludes: {
    "/*": ["./content/work/**/*", "./public/images/work/**/*"],
  },
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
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
