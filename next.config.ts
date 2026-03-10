import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Three.js / R3F must run on the client — exclude from server bundle
  serverExternalPackages: ['three'],
  // Allow images from any HTTPS source (external URLs)
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
};

export default nextConfig;
