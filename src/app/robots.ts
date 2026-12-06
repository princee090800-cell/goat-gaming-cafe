import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: "https://princee090800-cell.github.io/goat-gaming-cafe/sitemap.xml" };
}
