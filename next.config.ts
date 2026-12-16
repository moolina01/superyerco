import type { NextConfig } from "next";
import { IMG_VERSION } from "./src/lib/imageVersion";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.1.5"],
  images: {
    // Las fotos de productos llevan ?v=N para saltarse la caché al reemplazarlas.
    localPatterns: [
      { pathname: "/productos/**", search: `?v=${IMG_VERSION}` },
      { pathname: "/**", search: "" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
