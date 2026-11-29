import type { NextConfig } from "next";

const securityHeaders = [
  // Prevent the site from being embedded in iframes on other origins (clickjacking)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Stop browsers from MIME-sniffing the content type
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Only send the origin as referrer, never the full URL
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Disable browser features not needed by a portfolio
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  // Force HTTPS for 2 years (only applies when served over HTTPS)
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // Content Security Policy
  // - default-src 'self': all resources must come from our origin by default
  // - script-src 'self' 'unsafe-inline': Next.js requires unsafe-inline for hydration
  // - style-src 'self' 'unsafe-inline': Tailwind inline styles require this
  // - img-src 'self' data: blob:: allow our images plus data URIs
  // - font-src 'self': Next.js self-hosts Google Fonts at build time
  // - connect-src 'self' + Vercel Analytics: fetch/XHR to our origin and Vercel's analytics endpoints
  // - frame-ancestors 'self': deny framing from other origins
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
      "frame-ancestors 'self'",
      "frame-src 'self' https://challenges.cloudflare.com",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Project pages removed from the site; keep old links and search results working.
  async redirects() {
    return [
      {
        source: "/projects/admin-console-modernization",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/projects/integration-test-automation-initiative",
        destination: "/projects/emergency-operations-control-platform",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
