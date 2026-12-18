/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.PAGES_EXPORT === "1" ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
  allowedDevOrigins: ["38.242.224.122", "port3000.server.owbird.dev"],
  typescript: {
    ignoreBuildErrors: true,
  }
}

export default nextConfig
