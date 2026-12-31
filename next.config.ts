import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build every page to plain HTML in out/, so the site can be hosted anywhere.
  // cacheComponents and partialPrefetching (on in the starter) are not supported
  // with static export, so they are left off.
  output: "export",
  turbopack: {
    // This folder is the project root (there is another package-lock.json higher up)
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
