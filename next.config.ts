import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  trailingSlash: isStaticExport,
  images: {
    unoptimized: isStaticExport,
  },
};

if (isStaticExport) {
  nextConfig.output = "export";
}

export default nextConfig;
