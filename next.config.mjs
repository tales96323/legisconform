/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Server Actions já são estáveis no Next 15; mantemos defaults.
  },
};

export default nextConfig;
