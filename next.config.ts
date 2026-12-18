import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for next-mdx-remote under Turbopack: without it the package is
  // loaded with its own copy of React and blog posts fail to render on the
  // server. See https://github.com/vercel/next.js/issues/64525
  transpilePackages: ["next-mdx-remote"],

  // The association file that lets links on NFC tags open the RFID app has no
  // file extension, so it would otherwise be served without a JSON content
  // type, which Apple requires.
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
