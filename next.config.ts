import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",            // build a static site into /out (needed for GitHub Pages)
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;