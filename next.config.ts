import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75],
    // One output format halves the variants Vercel transforms and caches.
    formats: ["image/webp"],
    // Fewer widths means fewer optimized variants stored and billed on Vercel.
    deviceSizes: [640, 828, 1200, 1920, 2560],
    imageSizes: [48, 96, 128, 256, 384],
    // Photos never change under the same filename, so keep optimized copies for a year.
    minimumCacheTTL: 31536000,
  },
  // Legacy Showit URLs that are now sections of the one-page home.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/testimonials", destination: "/#testimonials", permanent: true },
      { source: "/in-person-programs", destination: "/#programs", permanent: true },
    ];
  },
};

export default nextConfig;
