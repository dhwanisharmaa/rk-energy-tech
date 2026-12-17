/** @type {import('next').NextConfig} */
const isExport = process.env.STATIC_EXPORT === "1";
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: isExport },
  ...(isExport ? { output: "export" } : {}),
};
export default nextConfig;
