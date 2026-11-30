import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return site.origin ? ["/", "/privacy", "/terms"].map((path) => ({ url: new URL(path, site.origin).href })) : [];
}
