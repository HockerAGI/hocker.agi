import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Content-Security-Policy", value: [
      "default-src 'self'","base-uri 'self'","object-src 'none'","frame-ancestors 'none'",
      "form-action 'self' mailto:","script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net",
      "style-src 'self' 'unsafe-inline'","img-src 'self' data: blob: https://www.facebook.com",
      "font-src 'self' data:","connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://graph.facebook.com",
      "manifest-src 'self'","upgrade-insecure-requests",
    ].join("; ") },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  compiler: { removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false },
  async redirects() {
    return [
      { source: "/callback", destination: "/contacto", permanent: true },
      { source: "/login", destination: "/contacto", permanent: true },
      { source: "/fases", destination: "/empresa", permanent: true },
      { source: "/live", destination: "/empresa", permanent: true },
      { source: "/status", destination: "/empresa", permanent: true },
      { source: "/apps/nexpa-app", destination: "/apps/nexpa", permanent: true },
      { source: "/portafolio/score-store", destination: "/portafolio/ecommerce-dropshipping", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/api/(.*)", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
