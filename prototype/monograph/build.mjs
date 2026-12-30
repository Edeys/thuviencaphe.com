// Build standalone Monograph v2 prototype (F:\Thuviencaphe.com\prototype\monograph.html).
// Uses existing self-hosted fonts & photography from prototype/atlas/assets and the 18-article snapshot.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const here = path => new URL(path, import.meta.url);
const read = path => readFile(here(path), 'utf8');
const binary = async path => (await readFile(here('../atlas/assets/' + path))).toString('base64');

const [snapshot, taxonomy, template, styles, diagrams, script, pitch] = await Promise.all([
  read('../index.html'),
  read('../../docs/research-v0.1/taxonomy-v0.1.json'),
  read('template.html'),
  read('monograph.css'),
  read('diagrams.js'),
  read('monograph.js'),
  read('../atlas/de-xuat-bai-viet.md'),
]);

const match = snapshot.match(/<script type="application\/json" id="library-data">([\s\S]*?)<\/script>/);
if (!match) throw new Error('Missing library-data snapshot in prototype/index.html');

const { categories, articles } = JSON.parse(match[1]);
const { domains } = JSON.parse(taxonomy);
const series = categories.flatMap(c => c.series);

const data = {
  series: series.map(({ title, articleIds }) => ({ title, articleIds })),
  topics: domains.map(({ id, title, children }) => ({
    id,
    title,
    subtopics: (children || []).map(c => c.title),
  })),
  articles: articles.map(({ id, title, description, body, sources }) => ({
    id,
    title,
    description,
    body,
    sources: (sources || []).map(({ title, course, url }) => {
      const link = new URL(url);
      if (!/^https?:$/.test(link.protocol)) throw new Error('Invalid reference URL: ' + url);
      return { title, course, url };
    }),
  })),
};

const fonts = [
  ['newsreader-roman', 'Newsreader', 'normal', '300 800'],
  ['newsreader-italic', 'Newsreader', 'italic', '300 800'],
  ['be-regular', 'Be Vietnam Pro', 'normal', '400'],
  ['be-semibold', 'Be Vietnam Pro', 'normal', '600'],
];
const vietnamese = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';

const faces = await Promise.all(
  fonts.flatMap(([file, name, style, weight]) =>
    ['latin', 'vi'].map(async subset =>
      `@font-face{font-family:"${name}";font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${await binary(file + '-' + subset + '.woff2')}) format('woff2');${subset === 'vi' ? 'unicode-range:' + vietnamese + ';' : ''}}`
    )
  )
);

const licenses = await Promise.all(['newsreader', 'bevietnampro'].map(name => read('../atlas/assets/' + name + '-OFL.txt')));
const art = await Promise.all(['harvest', 'scenes', 'plate'].map(async file =>
  `--img-${file}:url("data:image/webp;base64,${await binary(file + '.webp')}");`
));

const html = template
  .replace('/* STYLES */', () => `/*! ${licenses.join('\n')} */\n${faces.join('\n')}\n:root{${art.join('')}}\n${styles}`)
  .replace('/* CONTENT */', () => JSON.stringify(data).replace(/</g, '\\u003c'))
  .replace('/* PITCH */', () => pitch.replace(/</g, '&lt;'))
  .replace('/* DIAGRAMS */', () => diagrams)
  .replace('/* APP */', () => script);

const output = here('../monograph.html');
await writeFile(output, html);
console.log(`${fileURLToPath(output)} | ${data.topics.length} pillars | ${articles.length} articles | ${(Buffer.byteLength(html) / 1024).toFixed(0)} KiB`);
