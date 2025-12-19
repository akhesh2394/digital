/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    // Optional: short legacy-like routes (inf_15, pur_30, par_25) -> new reader URLs
    return [
      { source: "/inf_:canto(\d+)", destination: "/dante/divine-comedy/inferno/:canto" },
      { source: "/pur_:canto(\d+)", destination: "/dante/divine-comedy/purgatorio/:canto" },
      { source: "/par_:canto(\d+)", destination: "/dante/divine-comedy/paradiso/:canto" },
    ];
  },
};

export default nextConfig;
