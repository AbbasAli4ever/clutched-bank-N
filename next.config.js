/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, 
  }, 
  webpack: (config, { isServer }) => {
    // Disable filesystem caching to avoid serialization warnings
    config.cache = false;
    return config;
  }, 
};

module.exports = nextConfig;
