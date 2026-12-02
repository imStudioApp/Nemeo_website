import type { MetadataRoute } from "next";
import { IPHONE_STORAGE_GUIDE_PATH, SITE_URL } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", IPHONE_STORAGE_GUIDE_PATH, "/privacy/", "/terms/", "/support/", "/contact/"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
