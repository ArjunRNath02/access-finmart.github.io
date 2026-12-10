import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Makes https://yoursite.com/admin open the CMS page in /public/admin
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
};

export default nextConfig;
