import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    lang: "uz",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icons/passport-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/passport-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/passport-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
