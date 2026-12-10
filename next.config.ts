import type { NextConfig } from "next";
// Old addresses from the French-first week (9-10 Dec 2026) move to the English-first scheme.
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/spices/:slug", destination: "/spices/:slug", permanent: true },
      { source: "/epices/:slug", destination: "/fr/epices/:slug", permanent: true },
      { source: "/panier", destination: "/fr/panier", permanent: true },
      { source: "/livraison", destination: "/fr/livraison", permanent: true },
    ];
  },
};
export default config;
