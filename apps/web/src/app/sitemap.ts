import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { readDb } from "@/lib/server/store";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/about/story",
    "/about/mission",
    "/about/vision",
    "/about/leadership",
    "/mines",
    "/products",
    "/investment",
    "/investment/request",
    "/investor-relations",
    "/certificates",
    "/licenses",
    "/gallery",
    "/community",
    "/faqs",
    "/contact",
    "/privacy",
    "/terms",
    "/login",
    "/register",
    "/forgot-password",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const db = readDb();
  const productRoutes = db.stones
    .filter((s) => s.published)
    .map((p) => ({
      url: `${site.url}/products/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  return [...routes, ...productRoutes];
}
