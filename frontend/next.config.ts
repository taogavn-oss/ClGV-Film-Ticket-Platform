import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'vnpay.vn',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'http',
        hostname: '16.179.215.65',
      },
      {
        protocol: 'https',
        hostname: '16.179.215.65',
      },
      {
        protocol: 'https',
        hostname: '16-179-215-65.sslip.io',
      },
      {
        protocol: 'https',
        hostname: 'api.clgvcinema.com',
      },
    ],
  },
};

export default nextConfig;
