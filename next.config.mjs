/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // A week: long enough to help repeat visits, short enough that a replaced file shows up.
    // No caching in development, so a photo replaced under the same name shows at once.
    minimumCacheTTL: process.env.NODE_ENV === "development" ? 0 : 604800,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "40mb",
    },
  },
};

export default nextConfig;
