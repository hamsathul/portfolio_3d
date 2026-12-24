// Writes one finished HTML file per page, so visitors and search engines get content without waiting for JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { absolute, paths, render, resolve } from '../.ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head({ path, title, description, image }) {
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${absolute(image)}" />`,
  ];
  if (path) tags.push(`<link rel="canonical" href="${absolute(path)}" />`, `<meta property="og:url" content="${absolute(path)}" />`);
  else tags.push('<meta name="robots" content="noindex" />');
  return tags.join('\n    ');
}

const page = (route, pathname) =>
  template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head(route))
    .replace('<!--app-->', () => render(pathname));

await mkdir('dist/work', { recursive: true });
for (const path of paths) {
  await writeFile(`dist${path === '/' ? '/index' : path}.html`, page(resolve(path), path));
}
await writeFile('dist/404.html', page(resolve('/404'), '/404'));
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${absolute(p)}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
await rm('.ssr', { recursive: true });
console.log(`Prerendered ${paths.length} pages`);
