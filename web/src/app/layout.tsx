import type { Metadata, Viewport } from "next";
import { Lexend, Roboto } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import CommandSearch from "@/components/ui/CommandSearch";
import JsonLd from "@/components/seo/JsonLd";
import { getAllArticles } from "@/lib/articles";
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/schema";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_INDEXABLE,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lexend",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const HOME_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: HOME_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: SITE_INDEXABLE,
    follow: SITE_INDEXABLE,
    ...(SITE_INDEXABLE
      ? {
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const articles = getAllArticles().map((a) => ({
    slug: a.slug,
    title: a.title,
    category: a.category,
    excerpt: a.excerpt,
    stage: a.stage,
  }));

  const orgSchema = buildOrganizationSchema();
  const websiteSchema = buildWebsiteSchema();

  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${lexend.variable} ${roboto.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--fg)]">
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("tvcp-theme");var m=document.querySelector(\'meta[name="color-scheme"]\');if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t;if(m)m.content=t}else{delete document.documentElement.dataset.theme;if(m)m.content="light dark"}}catch(e){}',
          }}
        />
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CommandSearch articles={articles} />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
