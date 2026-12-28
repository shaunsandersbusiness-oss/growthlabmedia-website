// Runs after the two Vite builds (see "build" in package.json). For every page it writes a real HTML file with the
// page's text, title, description and structured data already in it, so search engines and AI assistants can read
// the site without running any JavaScript. It also writes sitemap.xml, robots.txt, llms.txt and the 404 page.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'dist');
const { render, PAGES, SITE, HOME_FAQS, LEGAL, CHAT, showsChat, headFor } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const today = new Date().toISOString().slice(0, 10);

const chat = `<script src="${CHAT.src}" data-resources-url="${CHAT.resourcesUrl}" data-widget-id="${CHAT.widgetId}" defer></script>`;

function page(route, { noindex = false } = {}) {
  const h = headFor(route);
  const head = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:image" content="${SITE.url}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:image" content="${SITE.url}/og-image.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="geo.region" content="US-NY" />`,
    `<meta name="geo.placename" content="${esc(SITE.base.city)}" />`,
    `<script type="application/ld+json">${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
  return template.replace('<!--seo-head-->', head).replace('<!--app-html-->', render(route)).replace('<!--chat-widget-->', showsChat(route) ? chat : '');
}
function write(file, text) { const f = path.join(dist, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); }

const routes = ['/', '/book', ...PAGES.map(p => p.path), ...LEGAL.map(l => l.path)];
for (const r of routes) write(r === '/' ? 'index.html' : r.slice(1) + '.html', page(r));
write('growth-audit.html', page('/growth-audit')); // same page as /book; its canonical points there
write('404.html', page('/page-not-found', { noindex: true }));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${SITE.url}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);

// Everyone may read the site, including the crawlers AI assistants use to find and quote sources.
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot'];
write('robots.txt', `User-agent: *\nAllow: /\n\n${bots.map(b => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// llms.txt: a plain-text summary of the business for AI assistants.
const group = (kind, label) => `## ${label}\n\n${PAGES.filter(p => p.kind === kind).map(p => `- [${p.nav}](${SITE.url}${p.path}): ${p.description}`).join('\n')}`;
write('llms.txt', `# ${SITE.name}

> ${SITE.summary}

- Based in: ${SITE.base.city}, ${SITE.base.region}
- Founder: ${SITE.founder}
- Contact: ${SITE.phone}, ${SITE.email}
- Who it works with: ${SITE.audience}
- Service area: ${SITE.areas.join('; ')}
- How it works: the ${SITE.system} has four parts run by one team: Brand Foundation (AI-assisted research, plan, strategy, scripts and content), Attention Engine (ads and SEO), Conversion Mechanism (automated follow-up by text and email), Growth Loop (amplify what works, remove what does not, test new things based on data and feedback). Implementation takes about 90 days. The agency takes on five new businesses per quarter.
- First step: a free 45-minute Local Growth Audit: ${SITE.url}/book

${group('service', 'Services')}

${group('industry', 'Who it helps')}

${group('area', 'Areas served')}

${group('guide', 'Guides')}

${group('case', 'Case studies')}

## Frequently asked questions

${HOME_FAQS.map(f => `### ${f.q}\n${f.a}`).join('\n\n')}
`);
console.log(`Pre-rendered ${routes.length + 2} pages, sitemap.xml, robots.txt, llms.txt`);
