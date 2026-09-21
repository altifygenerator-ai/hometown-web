import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const contentReviewed = new Date("2026-09-21T00:00:00-05:00");

const locationSlugs = [
  "amity-ar",
  "glenwood-ar",
  "arkadelphia-ar",
  "hot-springs-ar",
  "malvern-ar",
  "caddo-valley-ar",
  "benton-ar",
  "bryant-ar",
  "little-rock-ar",
  "maumelle-ar",
  "north-little-rock-ar",
];

const priorityByLocation: Record<string, number> = {
  "amity-ar": 0.95,
  "glenwood-ar": 0.9,
  "arkadelphia-ar": 0.9,
  "hot-springs-ar": 0.94,
  "malvern-ar": 0.78,
  "caddo-valley-ar": 0.75,
  "little-rock-ar": 0.84,
  "benton-ar": 0.78,
  "bryant-ar": 0.76,
  "maumelle-ar": 0.72,
  "north-little-rock-ar": 0.74,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const locationPages: MetadataRoute.Sitemap = locationSlugs.map((slug) => ({
    url: `${SITE_URL}/locations/${slug}`,
    lastModified: contentReviewed,
    changeFrequency: "monthly",
    priority: priorityByLocation[slug] ?? 0.72,
  }));

  const corePages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: contentReviewed,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/app-development-arkansas`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/custom-business-systems`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/local-seo-arkansas`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/google-ads-management-arkansas`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/social-media-marketing-arkansas`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/locations`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contractor-websites`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/vacation-rental-websites`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${SITE_URL}/hot-springs-contractor-websites`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${SITE_URL}/hot-springs-vacation-rental-websites`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.82,
    },
    {
      url: `${SITE_URL}/website-redesigns`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.82,
    },
    {
      url: `${SITE_URL}/website-maintenance`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${SITE_URL}/free-preview`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.82,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: contentReviewed,
      changeFrequency: "monthly",
      priority: 0.72,
    },
  ];

  return [...corePages, ...locationPages];
}
