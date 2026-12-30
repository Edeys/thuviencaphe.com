import imageManifest from "@/data/image-manifest.json";

type ManifestEntry = {
  width: number;
  height: number;
  defaultSrc: string;
  variants: { width: number; src: string }[];
};

const MANIFEST = imageManifest as Record<string, ManifestEntry>;

export interface ResponsiveImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Static-export friendly responsive <img> backed by sharp-generated WebP variants.
 * Ensures only the LCP hero image gets priority/eager loading while below-the-fold
 * cards stay lazy with explicit width/height to prevent CLS and preload spam.
 */
export default function ResponsiveImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
}: ResponsiveImageProps) {
  const entry = Object.hasOwn(MANIFEST, src) ? MANIFEST[src] : undefined;
  const resolvedSrc = entry?.defaultSrc ?? src;
  const srcSet = entry?.variants.length
    ? entry.variants.map((v) => `${v.src} ${v.width}w`).join(", ")
    : undefined;

  return (
    <img
      src={resolvedSrc}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={entry?.width}
      height={entry?.height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
