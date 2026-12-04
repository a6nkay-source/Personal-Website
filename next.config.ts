import type { NextConfig } from "next";

/** "/Personal-Website" when building for GitHub Pages (set by the deploy workflow). */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // A fully static site: `next build` writes it to out/ for GitHub Pages.
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // GitHub Pages has no image optimisation server; files are served as they are.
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
