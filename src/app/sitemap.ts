import type { MetadataRoute } from "next";

const base = "https://princee090800-cell.github.io/goat-gaming-cafe";
const routes = [
  "", "/experiences", "/pc-gaming", "/console-gaming", "/sim-racing", "/pool",
  "/streaming", "/games", "/locations", "/locations/jayanagar", "/locations/new-bel-road",
  "/pricing", "/booking", "/events", "/events/private", "/community",
  "/pc-builder", "/hardware", "/cafe", "/gallery", "/about", "/contact", "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: "weekly", priority: r === "" ? 1 : 0.8 }));
}
