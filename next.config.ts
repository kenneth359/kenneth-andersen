import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Redirect Vercel subdomain to canonical .no domain
      {
        source: "/:path*",
        has: [{ type: "host", value: "kenneth-andersen.vercel.app" }],
        destination: "https://kennethandersen.no/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Revalor concept prototype: static single-file page in public/revalor
      { source: "/revalor", destination: "/revalor/index.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/revalor/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/revalor",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
