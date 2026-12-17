import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/industries",
    ...(siteConfig.projects.length > 0 ? ["/projects"] : []),
    "/about",
    "/contact",
    "/guides",
    "/faq",
    "/privacy",
    "/terms",
  ];

  return [
    ...pages.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/contact" || path === "/services" ? 0.9 : 0.6,
    })),
    ...siteConfig.services.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...guides.map((guide) => ({
      url: `${siteConfig.url}/guides/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
