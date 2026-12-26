import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 3840 dropped from Next's defaults: no source asset on the site is wider than 3024px, so
    // that candidate could only ever be a wasted re-encode and a second cache entry for the
    // same pixels. Each page's `sizes` is what actually picks the width; this is the backstop.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // AVIF first: roughly 20% smaller than WebP for the same photo, and browsers that can't
    // decode it get WebP from the same request.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "https", hostname: "admin.divingclub.lk" },
    ],
  },
  // nginx serves www and apex identically; consolidate on the apex with a 301
  // rather than relying on the canonical tag alone.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.divingclub.lk" }],
        destination: "https://divingclub.lk/:path*",
        permanent: true,
      },
      // Pages that were dropped from the admin but are still linked and indexed.
      // /dive-sites/pigeon-island is deliberately absent: that page is coming back.
      ...[
        ["/activities/try-diving", "/courses/discover-scuba-diving"],
        ["/courses/scuba-diver", "/courses/discover-scuba-diving"],
        ["/courses/underwater-photography", "/courses"],
        ["/dive-sites/hms-hermes-wreck", "/blog/hms-hermes-wreck-complete-guide"],
        ["/dive-sites/ss-british-sergeant-wreck", "/dive-sites"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
