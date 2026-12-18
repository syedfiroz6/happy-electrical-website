
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  // GitHub Pages repository path
  basePath:
    process.env.NODE_ENV === "production"
      ? "/happy-electrical-website"
      : "",

  trailingSlash: true,

  // GitHub Pages does not provide Next.js image optimization
  images: {
    unoptimized: true,
  },

  // Not supported with static export
  cacheComponents: false,
  partialPrefetching: false,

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
