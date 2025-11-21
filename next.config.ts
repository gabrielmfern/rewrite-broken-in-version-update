import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/docs',
        destination: 'https://react-email.mintlify.dev/docs',
      },
      {
        source: '/docs/:path*',
        destination: 'https://react-email.mintlify.dev/docs/:path*',
      },
    ];
  },
};

export default nextConfig;
