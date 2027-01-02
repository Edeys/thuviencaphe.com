import type {
  AboutPage,
  Article,
  BreadcrumbList,
  CollectionPage,
  ContactPage,
  DefinedTermSet,
  FAQPage,
  ImageObject,
  Organization,
  Person,
  WebSite,
  WithContext,
} from "schema-dts";
import {
  DEFAULT_OG_IMAGE,
  SITE_CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { AUTHORS, resolveAuthor } from "@/data/authors";
import type { ArticleFaq, ArticleRecord } from "@/lib/articles";
import type { ValueChainPillar } from "@/data/pillars";
import type { GlossaryTerm } from "@/data/glossary";
import imageManifest from "@/data/image-manifest.json";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_ID = `${SITE_URL}/#logo`;

type ManifestEntry = {
  width: number;
  height: number;
  defaultSrc: string;
  variants: { width: number; src: string }[];
};

const MANIFEST = imageManifest as Record<string, ManifestEntry>;

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export function buildImageObject(
  pathOrUrl: string,
  caption?: string
): ImageObject {
  const entry = Object.hasOwn(MANIFEST, pathOrUrl) ? MANIFEST[pathOrUrl] : undefined;
  return {
    "@type": "ImageObject",
    url: toAbsoluteUrl(entry?.defaultSrc ?? pathOrUrl),
    ...(entry
      ? {
          width: entry.width as unknown as string,
          height: entry.height as unknown as string,
        }
      : {}),
    ...(caption ? { caption } : {}),
  };
}

export function buildOrganizationSchema(): WithContext<Organization> {
  const logo: ImageObject = {
    "@type": "ImageObject",
    "@id": LOGO_ID,
    url: toAbsoluteUrl(SITE_LOGO_URL),
    contentUrl: toAbsoluteUrl(SITE_LOGO_URL),
    width: 512 as unknown as string,
    height: 512 as unknown as string,
    caption: SITE_NAME,
  };

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    logo,
    image: { "@id": LOGO_ID },
    founder: { "@id": AUTHORS["xuan-loi"].url },
    publishingPrinciples: `${SITE_URL}/tac-gia/`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "editorial",
      email: SITE_CONTACT_EMAIL,
      availableLanguage: ["Vietnamese"],
    },
  };
}

export function buildWebsiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "vi-VN",
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
  };
}

export interface BreadcrumbItemInput {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItemInput[]
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

function toIsoDate(dateStr: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? `${dateStr}T00:00:00+07:00`
    : dateStr;
}

export function buildArticleSchema(
  article: ArticleRecord,
  pillar?: ValueChainPillar
): WithContext<Article> {
  const url = `${SITE_URL}/bai-viet/${article.slug}/`;
  const authorProfile = resolveAuthor(article.authorId, article.author);
  const wordCount = article.content
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const authorNode: Person | Organization | { "@id": string } =
    authorProfile.type === "Person"
      ? {
          "@type": "Person",
          "@id": authorProfile.url,
          name: authorProfile.name,
          jobTitle: authorProfile.role,
          url: authorProfile.url,
          worksFor: { "@id": ORG_ID },
          ...(authorProfile.sameAs?.length ? { sameAs: authorProfile.sameAs } : {}),
        }
      : { "@id": ORG_ID };

  const keywordSet = new Set<string>();
  if (article.primaryKeyword?.trim()) {
    keywordSet.add(article.primaryKeyword.trim());
  }
  if (article.category?.trim()) {
    keywordSet.add(article.category.trim());
  }
  const keywords = Array.from(keywordSet).join(", ");

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.seoDescription ?? article.excerpt,
    image: buildImageObject(article.coverImage, article.coverAlt),
    datePublished: toIsoDate(article.date),
    dateModified: toIsoDate(article.updatedAt),
    inLanguage: "vi-VN",
    wordCount,
    articleSection: pillar ? pillar.name : article.category,
    isPartOf: { "@id": WEBSITE_ID },
    author: authorNode,
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(keywords ? { keywords } : {}),
    ...(article.references.length > 0
      ? {
          citation: article.references.map((ref) =>
            ref.url
              ? `${ref.title} — ${ref.source} (${ref.url})`
              : `${ref.title} — ${ref.source}`
          ),
        }
      : {}),
  };
}

/**
 * Retained for semantic Q&A interoperability & AGENTS.md 7-schema parity.
 * Note: Google retired FAQ rich results for all sites on May 7, 2026.
 */
export function buildFaqSchema(items: ArticleFaq[]): WithContext<FAQPage> | null {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildCollectionSchema(opts: {
  name: string;
  description: string;
  path: string;
  items: { title: string; slug: string }[];
}): WithContext<CollectionPage> {
  const url = toAbsoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: opts.name,
    description: opts.description,
    url,
    inLanguage: "vi-VN",
    isPartOf: { "@id": WEBSITE_ID },
    hasPart: opts.items.map((item) => ({
      "@type": "Article",
      headline: item.title,
      url: `${SITE_URL}/bai-viet/${item.slug}/`,
    })),
  };
}

export function buildGlossarySchema(
  terms: GlossaryTerm[]
): WithContext<DefinedTermSet> {
  const url = `${SITE_URL}/tu-dien/`;
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${url}#termset`,
    name: `Từ điển Thuật ngữ Cà phê — ${SITE_NAME}`,
    url,
    inLanguage: "vi-VN",
    isPartOf: { "@id": WEBSITE_ID },
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      alternateName: t.en,
      description: t.short,
      url: `${url}#${t.id}`,
      inDefinedTermSet: `${url}#termset`,
    })),
  };
}

export function buildAboutPageSchema(): WithContext<AboutPage> {
  const url = `${SITE_URL}/tac-gia/`;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#page`,
    name: `Nguyên tắc biên tập & Đối chiếu nguồn — ${SITE_NAME}`,
    url,
    inLanguage: "vi-VN",
    isPartOf: { "@id": WEBSITE_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: toAbsoluteUrl(DEFAULT_OG_IMAGE),
      width: 1200 as unknown as string,
      height: 630 as unknown as string,
    },
    mainEntity: { "@id": ORG_ID },
  };
}

export function buildContactPageSchema(): WithContext<ContactPage> {
  const url = `${SITE_URL}/chinh-sach/`;
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#page`,
    name: `Chính sách, Đính chính & Liên hệ — ${SITE_NAME}`,
    url,
    inLanguage: "vi-VN",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
  };
}

export function buildFounderPersonSchema(): WithContext<Person> {
  const founder = AUTHORS["xuan-loi"];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": founder.url,
    name: founder.name,
    jobTitle: founder.role,
    description: founder.bio,
    url: founder.url,
    knowsAbout: founder.knowsAbout,
    worksFor: { "@id": ORG_ID },
    ...(founder.sameAs?.length ? { sameAs: founder.sameAs } : {}),
  };
}
