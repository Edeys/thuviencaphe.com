export const SITE_URL = "https://thuviencaphe.com";
export const SITE_NAME = "Thư Viện Cà Phê";
export const SITE_TAGLINE = "Tri thức chuỗi giá trị cà phê Việt Nam";
export const SITE_DESCRIPTION =
  "Chuyên trang tri thức cà phê tiếng Việt xuyên suốt 6 chặng từ cây trồng, sơ chế, Fine Robusta, rang mộc đến pha chế và cảm quan — có nguồn đối chiếu.";
export const DEFAULT_OG_IMAGE = "/og-default.jpg";
export const SITE_LOGO_URL = "/logo.png";
export const SITE_CONTACT_EMAIL = "bientap@thuviencaphe.com";
export const GA_MEASUREMENT_ID = "G-08HQRHM264";

/**
 * Single boolean switch keeping staging safe (noindex, nofollow + Disallow: /)
 * until public launch. Set NEXT_PUBLIC_SITE_INDEXABLE=true only when building
 * for live production deployment with scripts/production.htaccess.
 */
export const SITE_INDEXABLE =
  process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
