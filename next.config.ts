import type { NextConfig } from "next";
import {IMAGE_CONFIG} from "./lib/image-config";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/portfolio/download": ["./public/documents/LA-Construction-Portfolio.pdf"],
  },
  images: {
    localPatterns: IMAGE_CONFIG.localPatterns,
    remotePatterns: IMAGE_CONFIG.remotePatterns,
    deviceSizes: IMAGE_CONFIG.deviceSizes,
    imageSizes: IMAGE_CONFIG.imageSizes,
    qualities: IMAGE_CONFIG.qualities,
    formats: ['image/webp'],
    minimumCacheTTL: IMAGE_CONFIG.minimumCacheTTL,
  },
  async headers() {
    return [
      {source:'/fonts/:path*',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},
      // Editable assets revalidate after an hour; never cache admin or forms.
      ...['/assets/:path*','/company-work/:path*','/documents/:path*'].map(source=>({source,headers:[{key:'Cache-Control',value:'public, max-age=3600, stale-while-revalidate=86400'}]})),
    ];
  },
  typescript: {
    // The project contains Cloudflare-specific files (db/, build/) that are not used on Vercel.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
