import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["prom-client"],
  // News RAG is hidden while its upstream news API is down. Remove this redirect
  // (and restore the project card / navbar link) to bring it back.
  async redirects() {
    return [
      { source: "/ai-dan/news", destination: "/ai-dan/mnist", permanent: false },
    ];
  },
};

export default nextConfig;
