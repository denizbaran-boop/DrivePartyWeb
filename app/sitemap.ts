import type { MetadataRoute } from "next";

const BASE_URL = "https://www.driveparty.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    "",
    "/privacy-policy",
    "/en/privacy-policy",
    "/terms-of-use",
    "/en/terms-of-use",
    "/cookie-policy",
    "/kvkk",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
