import type { MetadataRoute } from "next";
import {
  getAllArticles,
  getArticlesByPillar,
  getLatestUpdateDate,
} from "@/lib/articles";
import { PILLARS } from "@/data/pillars";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const allArticles = getAllArticles();
  const siteLatest = getLatestUpdateDate(allArticles);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: siteLatest,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/kien-thuc/`,
      lastModified: siteLatest,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tu-dien/`,
      lastModified: siteLatest,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cong-cu/tinh-ty-le-pha/`,
      lastModified: siteLatest,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cong-cu/tra-cuu-giong-ca-phe/`,
      lastModified: siteLatest,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cong-cu/chan-doan-loi-chiet-xuat/`,
      lastModified: siteLatest,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tac-gia/`,
      lastModified: siteLatest,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/chinh-sach/`,
      lastModified: siteLatest,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const pillarPages: MetadataRoute.Sitemap = PILLARS.map((pillar) => {
    const pillarArticles = getArticlesByPillar(pillar.slug);
    const lastModified =
      pillarArticles.length > 0
        ? getLatestUpdateDate(pillarArticles)
        : siteLatest;
    return {
      url: `${SITE_URL}/chuyen-muc/${pillar.slug}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    };
  });

  const articlePages: MetadataRoute.Sitemap = allArticles.map((article) => ({
    url: `${SITE_URL}/bai-viet/${article.slug}/`,
    lastModified: new Date(`${article.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...pillarPages, ...articlePages];
}
