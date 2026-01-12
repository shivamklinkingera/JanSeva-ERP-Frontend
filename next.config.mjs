/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:3001", "192.168.1.42:3001"] 
    }
  }
};

export default nextConfig;
