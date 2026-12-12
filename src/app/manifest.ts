import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hocker AGI Technologies",
    short_name: "HOCKER AGI",
    description: "Ideas que funcionan. Sistemas que evolucionan.",
    start_url: "/",
    display: "standalone",
    background_color: "#010102",
    theme_color: "#010102",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
