import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WEB_ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_DIR = path.join(WEB_ROOT, "public");
const IMAGES_DIR = path.join(PUBLIC_DIR, "images");
const RESPONSIVE_DIR = path.join(IMAGES_DIR, "responsive");
const ICON_SVG = path.join(WEB_ROOT, "src", "app", "icon.svg");
const MANIFEST_PATH = path.join(WEB_ROOT, "src", "data", "image-manifest.json");

const TARGET_WIDTHS = [480, 960, 1280];

async function generateIcons() {
  const svgBuffer = fs.readFileSync(ICON_SVG);

  await sharp(svgBuffer, { density: 512 })
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, "logo.png"));

  await sharp(svgBuffer, { density: 360 })
    .resize(180, 180)
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, "apple-touch-icon.png"));

  console.log("Generated public/logo.png (512x512) and public/apple-touch-icon.png (180x180)");
}

async function generateDefaultOgImage() {
  const photoPath = path.join(IMAGES_DIR, "harvest.webp");
  const photoBuffer = await sharp(photoPath)
    .resize(540, 630, { fit: "cover", position: "center" })
    .toBuffer();

  const overlaySvg = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#16382b"/>
          <stop offset="100%" stop-color="#0f271e"/>
        </linearGradient>
        <linearGradient id="fadeEdge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0f271e" stop-opacity="1"/>
          <stop offset="35%" stop-color="#0f271e" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#0f271e" stop-opacity="0.08"/>
        </linearGradient>
      </defs>

      <!-- Left editorial background -->
      <rect x="0" y="0" width="662" height="630" fill="url(#bgGrad)"/>
      <!-- Smooth blend over photo seam -->
      <rect x="660" y="0" width="240" height="630" fill="url(#fadeEdge)"/>

      <!-- Brand badge -->
      <rect x="68" y="68" width="54" height="54" rx="12" fill="#b5481e"/>
      <ellipse cx="95" cy="95" rx="11.5" ry="15.5" transform="rotate(-18 95 95)" fill="none" stroke="#ffffff" stroke-width="3.2"/>
      <path d="M91 81 C94.8 88 95.5 92.2 95 95 C94.5 97.8 95.2 102 99 109" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>

      <text x="140" y="103" fill="#c8dbd2" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="3">
        THƯ VIỆN CÀ PHÊ
      </text>

      <!-- Terracotta accent rule -->
      <rect x="68" y="160" width="72" height="5" rx="2.5" fill="#d46233"/>

      <!-- Main Title -->
      <text x="68" y="242" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700">
        Từ cây trồng đến
      </text>
      <text x="68" y="308" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700">
        tách cà phê Việt Nam
      </text>

      <!-- Subtitle -->
      <text x="68" y="382" fill="#c8dbd2" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="400">
        Tri thức chuỗi giá trị 6 chặng · Có nguồn đối chiếu
      </text>
      <text x="68" y="420" fill="#c8dbd2" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="400">
        Cây trồng · Sơ chế · Fine Robusta · Rang · Pha chế · Cảm quan
      </text>

      <!-- Footer URL pill -->
      <rect x="68" y="504" width="276" height="48" rx="24" fill="#b5481e"/>
      <text x="206" y="536" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600">
        thuviencaphe.com
      </text>
    </svg>
  `);

  await sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 4,
      background: "#16382b",
    },
  })
    .composite([
      { input: photoBuffer, left: 660, top: 0 },
      { input: overlaySvg, left: 0, top: 0 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(PUBLIC_DIR, "og-default.jpg"));

  const stat = fs.statSync(path.join(PUBLIC_DIR, "og-default.jpg"));
  console.log(`Generated public/og-default.jpg (1200x630, ${(stat.size / 1024).toFixed(1)} KB)`);
}

async function generateResponsiveImages() {
  fs.mkdirSync(RESPONSIVE_DIR, { recursive: true });
  const files = fs
    .readdirSync(IMAGES_DIR)
    .filter((f) => /\.(webp|jpe?g|png)$/i.test(f))
    .sort();

  const manifest = {};

  for (const file of files) {
    const absPath = path.join(IMAGES_DIR, file);
    const baseName = file.replace(/\.[^.]+$/, "");
    const meta = await sharp(absPath).metadata();
    const width = meta.width ?? 1200;
    const height = meta.height ?? 675;

    const variants = [];
    for (const targetW of TARGET_WIDTHS) {
      if (targetW >= width) continue;
      const outName = `${baseName}-${targetW}w.webp`;
      const outPath = path.join(RESPONSIVE_DIR, outName);
      await sharp(absPath)
        .resize({ width: targetW, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(outPath);
      variants.push({
        width: targetW,
        src: `/images/responsive/${outName}`,
      });
    }

    // Always emit a cleanly compressed max-width variant so heavy originals (>150KB) stay fast
    const maxW = Math.min(width, 1280);
    const fullName = `${baseName}-${maxW}w.webp`;
    const fullPath = path.join(RESPONSIVE_DIR, fullName);
    await sharp(absPath)
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(fullPath);

    if (!variants.some((v) => v.width === maxW)) {
      variants.push({
        width: maxW,
        src: `/images/responsive/${fullName}`,
      });
    }

    variants.sort((a, b) => a.width - b.width);

    manifest[`/images/${file}`] = {
      width,
      height,
      defaultSrc: variants[variants.length - 1]?.src ?? `/images/${file}`,
      variants,
    };

    const sizesLog = variants
      .map((v) => {
        const kb = (fs.statSync(path.join(PUBLIC_DIR, v.src)).size / 1024).toFixed(0);
        return `${v.width}w:${kb}KB`;
      })
      .join(", ");
    console.log(`Optimized ${file} (${width}x${height}) -> ${sizesLog}`);
  }

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`Wrote ${path.relative(WEB_ROOT, MANIFEST_PATH)}`);
}

await generateIcons();
await generateDefaultOgImage();
await generateResponsiveImages();
