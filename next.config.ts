import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/galeri", destination: "/#galeri", permanent: true },
      { source: "/kontak", destination: "/#kontak", permanent: true },
    ];
  },
};

export default nextConfig;
