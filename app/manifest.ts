import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#060A14",
    theme_color: "#060A14",
    icons: [
      { src: "/brand/astrale-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/astrale-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
