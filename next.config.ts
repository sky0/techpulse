import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  trailingSlash: isStaticExport,
  serverExternalPackages: ["@prisma/client"],
  images: {
    unoptimized: isStaticExport,
  },
  allowedDevOrigins: ["*.trycloudflare.com", "*.loca.lt"],
  ...(isStaticExport ? { output: "export" as const } : {}),
};

export default nextConfig;
