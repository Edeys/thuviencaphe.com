import { statSync } from "node:fs";
import path from "node:path";
import { getAllArticles } from "@/lib/articles";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const articles = [...getAllArticles()].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
  const lastBuildDate = articles[0]?.updatedAt
    ? new Date(`${articles[0].updatedAt}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const itemsXml = articles
    .map((article) => {
      const link = `${SITE_URL}/bai-viet/${article.slug}/`;
      const pubDate = new Date(`${article.date}T00:00:00Z`).toUTCString();
      const imageUrl = `${SITE_URL}${article.coverImage}`;
      const imageBytes = statSync(path.join(process.cwd(), "public", article.coverImage)).size;
      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${escapeXml(article.category)}</category>`,
        `      <description>${escapeXml(article.seoDescription ?? article.excerpt)}</description>`,
        `      <enclosure url="${escapeXml(imageUrl)}" type="image/webp" length="${imageBytes}" />`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(SITE_NAME)}</title>`,
    `    <link>${SITE_URL}/</link>`,
    `    <description>${escapeXml(SITE_DESCRIPTION)}</description>`,
    "    <language>vi-VN</language>",
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
