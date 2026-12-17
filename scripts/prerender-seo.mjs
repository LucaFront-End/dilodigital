// ================================================================
// POST-BUILD STATIC HTML PRERENDERER + SITEMAP/ROBOTS GENERATOR
// Generates dist/<clean-route>/index.html for every Dilo Digital MX
// route with tailored <title>, <meta name="description">, canonical,
// Open Graph, Twitter Cards, JSON-LD, and semantic <h1> + <p>.
// ================================================================

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllPrerenderRoutes, SITE_ORIGIN, SITE_NAME } from '../src/utils/seoConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function upsertTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}

function buildRouteHtml(templateHtml, route, allRoutes) {
  let html = templateHtml;

  const titleEsc = escapeHtml(route.title);
  const descEsc = escapeHtml(route.description);
  const canonicalEsc = escapeHtml(route.canonical);
  const ogTypeEsc = escapeHtml(route.ogType || 'website');
  const ogImgEsc = escapeHtml(route.ogImage);
  const siteNameEsc = escapeHtml(SITE_NAME);

  // 1. <title>
  html = upsertTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${titleEsc}</title>`);

  // 2. <meta name="description">
  html = upsertTag(
    html,
    /<meta\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${descEsc}">`
  );

  // 3. <link rel="canonical">
  html = upsertTag(
    html,
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${canonicalEsc}">`
  );

  // 4. Open Graph tags
  html = upsertTag(
    html,
    /<meta\s+property=["']og:type["'][^>]*>/i,
    `<meta property="og:type" content="${ogTypeEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+property=["']og:site_name["'][^>]*>/i,
    `<meta property="og:site_name" content="${siteNameEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+property=["']og:url["'][^>]*>/i,
    `<meta property="og:url" content="${canonicalEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${titleEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${descEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+property=["']og:image["'][^>]*>/i,
    `<meta property="og:image" content="${ogImgEsc}">`
  );

  // 5. Twitter Card tags
  html = upsertTag(
    html,
    /<meta\s+name=["']twitter:card["'][^>]*>/i,
    `<meta name="twitter:card" content="summary_large_image">`
  );
  html = upsertTag(
    html,
    /<meta\s+name=["']twitter:title["'][^>]*>/i,
    `<meta name="twitter:title" content="${titleEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+name=["']twitter:description["'][^>]*>/i,
    `<meta name="twitter:description" content="${descEsc}">`
  );
  html = upsertTag(
    html,
    /<meta\s+name=["']twitter:image["'][^>]*>/i,
    `<meta name="twitter:image" content="${ogImgEsc}">`
  );

  // 6. JSON-LD Structured Data
  if (route.jsonLd) {
    const jsonLdRaw = JSON.stringify(route.jsonLd).replace(/<\//g, '<\\/');
    const jsonLdTag = `<script type="application/ld+json">${jsonLdRaw}</script>`;
    html = upsertTag(
      html,
      /<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      jsonLdTag
    );
  }

  // 7. Semantic crawlable HTML inside <div id="app"> (replaced on DOMContentLoaded by main.js)
  const navLinks = allRoutes
    .filter((r) =>
      [
        '/',
        '/branding',
        '/registro-marca',
        '/categoria/marketing-digital',
        '/categoria/desarrollo-web-ecommerce',
        '/categoria/seo-posicionamiento',
        '/categoria/produccion-digital',
        '/categoria/tecnologia-soluciones',
        '/portafolio',
        '/nosotros',
        '/contacto'
      ].includes(r.cleanPath)
    )
    .map((r) => `<a href="${escapeHtml(r.cleanPath)}">${escapeHtml(r.h1)}</a>`)
    .join(' · ');

  const semanticBody = `<div id="app"><article class="seo-prerender-shell" style="max-width:960px;margin:0 auto;padding:6rem 1.5rem;font-family:Outfit,system-ui,sans-serif;color:#141718;"><h1>${escapeHtml(
    route.h1 || route.title
  )}</h1><p>${escapeHtml(
    route.lead || route.description
  )}</p><nav aria-label="Navegación principal Dilo Digital MX" style="margin-top:2rem;font-size:0.9rem;opacity:0.85;">${navLinks}</nav></article></div>`;

  html = html.replace(/<div\s+id=["']app["']>\s*<\/div>/i, semanticBody);

  return html;
}

function buildSitemapXml(routes) {
  const today = new Date().toISOString().split('T')[0];
  const entries = routes
    .map((r) => {
      let priority = '0.8';
      let changefreq = 'weekly';
      if (r.cleanPath === '/') {
        priority = '1.0';
        changefreq = 'weekly';
      } else if (r.cleanPath === '/branding' || r.cleanPath === '/registro-marca') {
        priority = '0.95';
      } else if (r.cleanPath.startsWith('/categoria/') || r.cleanPath.startsWith('/servicio/')) {
        priority = '0.9';
      } else if (
        r.cleanPath === '/aviso-de-privacidad' ||
        r.cleanPath === '/terminos-y-condiciones' ||
        r.cleanPath === '/terminos'
      ) {
        priority = '0.4';
        changefreq = 'monthly';
      }
      return `  <url>
    <loc>${escapeHtml(r.canonical)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /api/
Disallow: /checkout

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const templateHtml = await fs.readFile(templatePath, 'utf8');
  const routes = getAllPrerenderRoutes();

  // Assert uniqueness across all prerendered routes
  const seenTitles = new Set();
  const seenDescs = new Set();
  const seenCanonicals = new Set();

  for (const r of routes) {
    if (seenTitles.has(r.title)) {
      throw new Error(`[SEO Prerender] Duplicate title detected: "${r.title}" on ${r.cleanPath}`);
    }
    if (seenDescs.has(r.description)) {
      throw new Error(`[SEO Prerender] Duplicate description detected on ${r.cleanPath}`);
    }
    if (seenCanonicals.has(r.canonical)) {
      throw new Error(`[SEO Prerender] Duplicate canonical detected: "${r.canonical}"`);
    }
    seenTitles.add(r.title);
    seenDescs.add(r.description);
    seenCanonicals.add(r.canonical);
  }

  for (const route of routes) {
    const renderedHtml = buildRouteHtml(templateHtml, route, routes);
    const outPath =
      route.cleanPath === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.cleanPath.replace(/^\//, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, renderedHtml, 'utf8');
  }

  // Generate sitemap.xml and robots.txt into both public/ and dist/
  const sitemapXml = buildSitemapXml(routes);
  const robotsTxt = buildRobotsTxt();

  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `[Dilo Digital SEO] Prerendered ${routes.length} unique static HTML routes + sitemap.xml + robots.txt`
  );
}

main().catch((err) => {
  console.error('[Dilo Digital SEO] Prerender failed:', err);
  process.exit(1);
});
