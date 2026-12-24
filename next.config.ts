import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // KTP Life is a Flutter build in public/life. A rewrite serves its page while
  // the address stays /life. Don't redirect /life/index.html here: browsers
  // remember the old permanent redirect, and the two would loop.
  async rewrites() {
    return [{ source: '/life', destination: '/life/index.html' }];
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.csv$/,
      use: 'raw-loader',
    });
    return config;
  },
  turbopack: {},
};

export default nextConfig;
