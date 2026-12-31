import { GA_MEASUREMENT_ID, SITE_INDEXABLE } from "@/lib/site";

/**
 * Nạp GA4 cho domain production ngay từ HTML tĩnh.
 * - Bản staging (SITE_INDEXABLE=false): không xuất thẻ script.
 * - Bản production build thử trên localhost/preview: tự bỏ qua để không gửi
 *   page_view giả vào property thật.
 */
export default function GoogleAnalytics() {
  if (!SITE_INDEXABLE) return null;

  const gtagSrc = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  const initScript = [
    "(function(){",
    'if(location.hostname!=="thuviencaphe.com"&&location.hostname!=="www.thuviencaphe.com")return;',
    "window.dataLayer=window.dataLayer||[];",
    "function gtag(){window.dataLayer.push(arguments);}",
    "window.gtag=gtag;",
    "gtag('js',new Date());",
    `gtag('config','${GA_MEASUREMENT_ID}');`,
    `var s=document.createElement('script');s.async=true;s.src=${JSON.stringify(gtagSrc)};document.head.appendChild(s);`,
    "})();",
  ].join("");

  return (
    <script
      id="tvcp-ga4-init"
      dangerouslySetInnerHTML={{ __html: initScript }}
    />
  );
}
