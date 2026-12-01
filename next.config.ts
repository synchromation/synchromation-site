import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for next-mdx-remote under Turbopack: without it the package is
  // loaded with its own copy of React and blog posts fail to render on the
  // server. See https://github.com/vercel/next.js/issues/64525
  transpilePackages: ["next-mdx-remote"],
};

export default nextConfig;
