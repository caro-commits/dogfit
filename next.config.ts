import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  async redirects() {
    return [
      {
        source: "/stages/evenements",
        destination: "/evenements",
        permanent: true,
      },
      {
        source: "/stages/fitness",
        destination: "/stages",
        permanent: true,
      },
      {
        source: "/tarifs",
        destination: "/cours/coaching-en-ligne",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
