import type { MetadataRoute } from "next";

const siteUrl = "https://www.indigomanpower.com";

const routes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/jobs", priority: 0.9, changeFrequency: "weekly" },
  { path: "/recruit/saudi-arabia", priority: 0.8, changeFrequency: "monthly" },
  { path: "/recruit/qatar", priority: 0.8, changeFrequency: "monthly" },
  { path: "/recruit/bahrain", priority: 0.8, changeFrequency: "monthly" },
  { path: "/recruit/oman", priority: 0.8, changeFrequency: "monthly" },
  { path: "/recruit/uae", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
] satisfies Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}>;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
