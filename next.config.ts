import type { NextConfig } from "next";

const config: NextConfig = {
  images: { deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920] },
  devIndicators: false,
  poweredByHeader: false,
};

export default config;
