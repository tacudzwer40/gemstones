import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products, news } from "@/lib/data";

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
    "/news",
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

  const productRoutes = products.map((p) => ({
    url: `${site.url}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const newsRoutes = news.map((n) => ({
    url: `${site.url}/news/${n.slug}`,
    lastModified: new Date(n.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...routes, ...productRoutes, ...newsRoutes];
}
