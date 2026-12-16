import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/newsite",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: { position: "bottom-left" },
  turbopack: {
    rules: {
      "*.css": {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
