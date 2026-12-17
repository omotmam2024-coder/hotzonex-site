import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // Restricts framing, plugins, form targets and <base> rewriting. Scripts are not
  // restricted here: that needs per-request nonces, which would end static rendering.
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Most visitors are on slow mobile connections, so pictures are served as AVIF
  // where the browser supports it, and large background photos may ask for quality 50.
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // www.hotzonex.dev is the one canonical address. Vercel's domain settings
      // redirect the apex hotzonex.dev to it; the old Vercel alias redirects here so
      // search engines and shared links never split between copies. Do not add an
      // www -> apex rule: with Vercel's apex -> www redirect that loops forever.
      // Per-deployment preview URLs do not match and keep working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "hotzonex-site(-omot-mam-s-projects)?\\.vercel\\.app" }],
        destination: "https://www.hotzonex.dev/:path*",
        permanent: true,
      },
      // Voucher prices and office pages were retired when the site became the
      // Hotzonex IT Solutions company site; their visitors are sent to the contact page.
      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/locations/:path*", destination: "/contact", permanent: true },
      // Services renamed or merged in the same change.
      { source: "/services/wifi-hotspot-vouchers", destination: "/services/mikrotik-configuration-hotspot", permanent: true },
      { source: "/services/home-office-internet", destination: "/services/business-home-internet", permanent: true },
      { source: "/services/network-setup-it-support", destination: "/services/network-installation-cabling", permanent: true },
      { source: "/services/it-support-consultancy", destination: "/services/it-support", permanent: true },
      { source: "/services/computer-sales-repair", destination: "/services", permanent: true },
      // The blog and site search were retired; send old links somewhere useful.
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/search", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
