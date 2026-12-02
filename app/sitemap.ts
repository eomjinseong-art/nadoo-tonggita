import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/basics", "/chords", "/strumming", "/practice", "/log"].map((p) => ({ url: `${SITE_URL}${p}` }));
}
