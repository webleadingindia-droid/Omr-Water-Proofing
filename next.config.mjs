/** Static export: build output goes to /out */
const nextConfig = {
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;