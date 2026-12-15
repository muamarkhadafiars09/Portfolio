/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Guardrail only: no <Image> on the site reaches /_next/image any more
    // (every asset is pre-sized, see WorkBinder's thumbOf). The AVIF route
    // hangs on this machine — a request whose Accept includes image/avif never
    // completes (25s timeout vs 101ms for webp) and, worse, an optimizer
    // request cancelled mid-encode wedges that URL for the life of the
    // process. Leave WebP as the only format so a future <Image> cannot
    // reintroduce either.
    formats: ["image/webp"],
  },
  // Hardening headers for every response. CSP is deliberately NOT set yet:
  // a strict policy would break Next's inline bootstrap/polyfill scripts —
  // revisit when deployment target is fixed. HSTS stays bare `max-age` (no
  // includeSubDomains) so a future plain-http subdomain can't be locked out.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // No MIME sniffing — kills content-type confusion on uploaded/media paths.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Nothing may frame this site: clickjacking surface = zero.
          { key: "X-Frame-Options", value: "DENY" },
          // Full URL only on same-origin navigation; cross-origin gets origin alone.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          // The site touches no device APIs — deny camera/mic/geolocation outright.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Dev gets its own distDir so `next dev` and `next build`/`next start` never
  // share .next — concurrent mutation caused prod-CSS wipes and build races
  // (PageNotFoundError: /_document) on this machine. Prod paths (.next) are
  // unchanged for build/start/deploy.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
