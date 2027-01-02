import type { Metadata } from "next";
import imageManifest from "@/data/image-manifest.json";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

type ManifestEntry = {
  width: number;
  height: number;
  defaultSrc: string;
  variants: { width: number; src: string }[];
};

const MANIFEST = imageManifest as Record<string, ManifestEntry>;

export const RSS_ALTERNATE_TYPES = {
  "application/rss+xml": `${SITE_URL}/rss.xml`,
};

export function resolveOgImage(pathOrUrl?: string, alt?: string): {
  url: string;
  width: number;
  height: number;
  alt: string;
} {
  const src = pathOrUrl || DEFAULT_OG_IMAGE;
  if (Object.hasOwn(MANIFEST, src)) {
    const entry = MANIFEST[src];
    const largest = entry.variants[entry.variants.length - 1];
    const targetW = largest?.width ?? entry.width;
    const targetH = Math.round(entry.height * (targetW / entry.width));
    return {
      url: largest?.src ?? entry.defaultSrc ?? src,
      width: targetW,
      height: targetH,
      alt: alt || SITE_NAME,
    };
  }
  return {
    url: src,
    width: 1200,
    height: 630,
    alt: alt || SITE_NAME,
  };
}

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogType?: "website" | "article";
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
}): Metadata {
  const ogTitle = opts.ogTitle ?? `${opts.title} | ${SITE_NAME}`;
  const ogImage = resolveOgImage(opts.image, opts.imageAlt ?? ogTitle);
  const fullUrl = `${SITE_URL}${opts.path}`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: opts.path,
      types: RSS_ALTERNATE_TYPES,
    },
    openGraph: {
      type: opts.ogType ?? "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url: fullUrl,
      title: ogTitle,
      description: opts.description,
      ...(opts.ogType === "article"
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime,
            section: opts.section,
          }
        : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: opts.description,
      images: [ogImage.url],
    },
  };
}
