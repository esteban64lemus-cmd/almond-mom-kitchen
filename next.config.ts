import type { NextConfig } from "next";

// Security headers for every page. CSP here only restricts framing, plugins,
// <base> and form targets, so third-party scripts (AdSense, Vercel Analytics,
// Kit) keep working without a nonce setup.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // /mission is the About page; keep /about as a stable URL for directories and bios.
  async redirects() {
    return [
      { source: "/about", destination: "/mission", permanent: true },
      // Old recipe slugs renamed when health claims were removed.
      { source: "/blog/bone-broth-detox-soup", destination: "/blog/bone-broth-soup", permanent: true },
      { source: "/blog/lemon-water-detox", destination: "/blog/lemon-acv-morning-drink", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
