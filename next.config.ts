import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// A next-intl plugin a src/i18n/request.ts fájlt tölti be kérésenként.
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default withNextIntl(nextConfig);
