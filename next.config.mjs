import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // A week: long enough to help repeat visits, short enough that a replaced file shows up.
    // No caching in development, so a photo replaced under the same name shows at once.
    minimumCacheTTL: process.env.NODE_ENV === "development" ? 0 : 604800,
  },
  experimental: {
    optimizeCss: true,
    serverActions: {
      bodySizeLimit: "40mb",
    },
  },
  async headers() {
    const publicRoutes = ["/", "/about", "/about/pivot", "/compete", "/contact", "/event", "/join", "/sponsor"];
    return [
      ...publicRoutes.map((source) => ({
        source,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      })),
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/imgs/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/svgs/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/pwa/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
