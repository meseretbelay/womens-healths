import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Remove invalid keys like swcMinify or appDir
  experimental: {}, 
};

export default nextConfig;
