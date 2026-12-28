import type { MetadataRoute } from "next";
import {
  getAllCountries,
  getAllScholarships,
  getCountrySections,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/countries",
    "/scholarships",
    "/resources",
    "/start",
    "/about",
    "/contribute",
  ];

  const countryRoutes = getAllCountries().flatMap((country) => [
    `/countries/${country.slug}`,
    ...getCountrySections(country.slug).map((section) => `/countries/${country.slug}/${section.slug}`),
  ]);

  const scholarshipRoutes = getAllScholarships()
    .map((scholarship) => `/scholarships/${scholarship.slug}`);

  return [
    ...staticRoutes,
    ...countryRoutes,
    ...scholarshipRoutes,
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/countries") ? 0.9 : 0.7,
  }));
}
