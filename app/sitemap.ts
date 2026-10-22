import type { MetadataRoute } from "next";
import { equipment } from "@/lib/equipment";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticRoutes = ["", "/rentals", "/sales", "/about", "/contact", "/privacy"];
  return [
    ...staticRoutes.map((path) => ({
      url: path === "" ? base : `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...equipment.map((item) => ({
      url: `${base}/equipment/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
