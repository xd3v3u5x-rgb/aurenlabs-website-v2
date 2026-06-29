import type { MetadataRoute } from "next";
import { locales, localizedPath, pages } from "./content";

const baseUrl = "https://aurenlabs.ai";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = locales.flatMap((locale) => [
    localizedPath(locale),
    ...pages.map((page) => localizedPath(locale, page.slug)),
  ]);

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route.endsWith("/contact") ? "monthly" : "weekly",
    priority: route === "/zh-TW" ? 1 : 0.8,
  }));
}
