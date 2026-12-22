import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Required in Next.js 16: the image qualities the optimizer may serve.
    qualities: [75],
  },
  // The Calendar tab points at the homepage schedule for now.
  async redirects() {
    return [{ source: "/calendar", destination: "/#schedule", permanent: false }];
  },
};

export default nextConfig;
