import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rudy's Auto Repair",
    short_name: "Rudy's Auto",
    description: "Honest auto repair in Houston, TX",
    start_url: "/",
    display: "standalone",
    background_color: "#1C1C1E",
    theme_color: "#FF6B35",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
