import type { MetadataRoute } from "next";
import {
  getAllCountries,
  getAllScholarships,
  getAllUniversities,
  getCountrySections,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/countries",
    "/universities",
    "/scholarships",
    "/resources",
    "/start",
    "/start/toolkit",
    "/start/compare",
    "/about",
    "/contribute",
  ];

  const countryRoutes = getAllCountries()
    .filter((country) => !country.frontmatter.test)
    .flatMap((country) => [
      `/countries/${country.slug}`,
      ...getCountrySections(country.slug)
        .filter((section) => !section.frontmatter.test)
        .map((section) => `/countries/${country.slug}/${section.slug}`),
    ]);

  const universityRoutes = getAllUniversities()
    .filter((university) => !university.frontmatter.test)
    .map((university) => `/universities/${university.slug}`);

  const scholarshipRoutes = getAllScholarships()
    .filter((scholarship) => !scholarship.frontmatter.test)
    .map((scholarship) => `/scholarships/${scholarship.slug}`);

  return [
    ...staticRoutes,
    ...countryRoutes,
    ...universityRoutes,
    ...scholarshipRoutes,
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/countries") ? 0.9 : 0.7,
  }));
}
