import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ["192.168.56.1", "localhost:3000", "127.0.0.1:3000"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "*.blob.vercel-storage.com" },
    ],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/blogs/:path*.pdf",
        headers: [
          ...securityHeaders,
          { key: "Content-Disposition", value: "inline" },
          { key: "Content-Type", value: "application/pdf" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/custom-software-development",
        destination: "/services/custom-software",
        permanent: true,
      },
      ...["hnsc-survival-analysis-xai", "deep-learning-skin-cancer-classification", "strata-website", "enquiry-follow-up"].map((slug) => ({
        source: `/portfolio/${slug}`,
        destination: "/portfolio",
        permanent: true,
      })),
      {
        source: "/blogs/ai-should-show-its-working",
        destination: "/blogs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
