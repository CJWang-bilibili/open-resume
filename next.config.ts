import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // @react-pdf/renderer must run in Node.js runtime only
  serverExternalPackages: ["@react-pdf/renderer"],
}

export default nextConfig
