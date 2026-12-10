import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Day hikes used to live under /treks; keep old links and search results working.
  async redirects() {
    return [
      // One canonical host, so search engines don't index www as a duplicate site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.unscaledhimalaya.com" }],
        destination: "https://unscaledhimalaya.com/:path*",
        permanent: true,
      },
      ...["kanyal-dhungri-trail", "lama-dugh-day-hike"].map((slug) => ({
        source: `/treks/${slug}`,
        destination: `/day-hikes/${slug}`,
        permanent: true,
      })),
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
    qualities: [75],
    formats: ["image/avif", "image/webp"],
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
