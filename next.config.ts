import { withWhopAppConfig } from "@whop/react/next.config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [{ hostname: "**" }],
  },
  // Ensure proper headers for Cloudflare/Vercel
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
  // Remotion configuration
  // Note: For Vercel deployment, use Remotion Lambda instead of local rendering
  // If self-hosting and not on Vercel, uncomment the following:
  // serverExternalPackages: ['@remotion/renderer'],
};

export default withWhopAppConfig(nextConfig);
