import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const prototypeDirectory = dirname(fileURLToPath(import.meta.url));
const originalWebsite = resolve(process.argv[2] || 'F:/Khóa Học Cà Phê/web');
const originalLibrary = join(originalWebsite, 'src/lib/library.mjs');
const manifestPath = join(originalWebsite, 'content-manifest/library.json');
const { createLibrary } = await import(pathToFileURL(originalLibrary).href);
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const library = createLibrary(manifest);

const data = {
  categories: library.listCategories().map(category => ({
    id: category.id,
    title: category.title,
    description: category.description,
    articleCount: category.articleCount,
    series: library.listSeries(category.id).map(series => ({
      id: series.id,
      title: series.title,
      description: series.description,
      articleIds: library.getSeriesArticles(series.id).map(article => article.id),
    })),
  })),
  articles: library.articles.map(article => ({
    id: article.id,
    categoryId: article.categoryId,
    title: article.title,
    description: article.description,
    body: article.body,
    minutes: article.minutes,
    sources: article.sources.map(source => ({
      title: source.title,
      url: source.url,
      course: source.course,
    })),
  })),
};

const safeJson = JSON.stringify(data)
  .replace(/</g, '\\u003c')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');
const template = await readFile(join(prototypeDirectory, 'template.html'), 'utf8');
const marker = '<!-- LIBRARY_DATA -->';
if (template.split(marker).length !== 2) throw new Error('Template must contain one library data marker.');
const html = template.replace(marker, '<script type="application/json" id="library-data">' + safeJson + '</script>');
await writeFile(join(prototypeDirectory, 'index.html'), html, 'utf8');
console.log('Prototype built: ' + data.categories.length + ' categories, ' + data.articles.length + ' public articles.');
