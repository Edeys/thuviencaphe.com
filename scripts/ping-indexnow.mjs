/**
 * Gửi toàn bộ URL trong web/out/sitemap.xml tới IndexNow (Bing, Copilot, Yandex)
 * ngay sau khi deploy production.
 *
 * Cách dùng:
 *   1. Tạo 1 chuỗi key hex ngẫu nhiên (32 ký tự), lưu file `web/public/<KEY>.txt`
 *      chứa đúng chuỗi <KEY> đó, build & deploy production.
 *   2. Chạy:
 *      INDEXNOW_KEY=<KEY> node scripts/ping-indexnow.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITEMAP_PATH = path.join(ROOT, "web", "out", "sitemap.xml");
const HOST = "thuviencaphe.com";
const KEY = process.env.INDEXNOW_KEY?.trim();

if (!KEY) {
  console.error("Thiếu biến môi trường INDEXNOW_KEY.");
  console.error("Ví dụ (PowerShell): $env:INDEXNOW_KEY='your32charkey'; node scripts/ping-indexnow.mjs");
  process.exit(1);
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error(`Không tìm thấy ${SITEMAP_PATH}. Hãy chạy build trước.`);
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error("sitemap.xml không có URL nào.");
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow for ${HOST}...`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log("Done.");
