import type { NextConfig } from "next";

// Scripts and frames come only from this site, Cal.com (booking), Cloudflare
// Turnstile (contact form) and Cloudflare Web Analytics, whose beacon Cloudflare
// adds by itself. Report-Only: the browser just logs violations to the
// console. Once none show up on the live site, rename the header to
// Content-Security-Policy to enforce it.
const dev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  // Next.js starts its prerendered pages with inline scripts
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://app.cal.com https://cal.com https://challenges.cloudflare.com https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline' https://app.cal.com https://cal.com",
  "img-src 'self' data: https://app.cal.com https://cal.com",
  "font-src 'self' data: https://app.cal.com https://cal.com",
  "connect-src 'self' https://app.cal.com https://cal.com https://challenges.cloudflare.com",
  "frame-src https://app.cal.com https://cal.com https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy-Report-Only", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // Note: `cacheComponents` is left off on purpose. Every page here is static,
  // and with it enabled the Cloudflare (OpenNext) worker hangs on page requests.
  experimental: {
    // one branded 404 for both language layouts
    globalNotFound: true,
    // the CSS arrives with the HTML, so the first paint needs no second request
    inlineCss: true,
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // case studies by brand name → their short address
    const brands = { taskogrill: "tasko", ruenfarm: "ruen", ozchili: "oz" };
    const cases = Object.entries(brands).flatMap(([brand, key]) =>
      ["/munkaink", "/en/work"].map((base) => ({
        source: `${base}/${brand}`,
        destination: `${base}/${key}`,
        permanent: true,
      })),
    );
    return [
      // www.lightningweb.hu → lightningweb.hu (one address for Google)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.lightningweb.hu" }],
        destination: "https://lightningweb.hu/:path*",
        permanent: true,
      },
      ...cases,
    ];
  },
};

export default nextConfig;
