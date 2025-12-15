import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fakestoreapi.com',
        // The pathname is optional but good practice to scope it, 
        // using ** allows any path on that domain.
        pathname: '/img/**', 
      },
    ],
  },
};

export default nextConfig;
