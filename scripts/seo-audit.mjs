import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.argv[2] || 'dist');
const siteUrl = (process.argv[3] || 'https://airportrank.blog').replace(/\/$/, '');

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function stripTags(str) {
  return str
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUrlPath(p) {
  if (!p) return '/';
  let clean = p.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return null;
  if (clean !== '/' && !clean.endsWith('/') && !path.extname(clean)) {
    clean += '/';
  }
  return clean;
}

const files = walkHtml(distDir);
const pages = [];
const inLinks = new Map();

for (const file of files) {
  const relRaw = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  const urlPath = relRaw === '/index.html' ? '/' : relRaw.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  const title = (html.match(/<title>([^<]*)<\/title>/i)?.[1] || '').trim();
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] || '').trim();
  const robotsMeta = (html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const ogImage = (html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const twitterCard = (html.match(/<meta\s+name="twitter:card"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const lang = (html.match(/<html[^>]*\slang="([^"]*)"/i)?.[1] || '').trim();

  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => stripTags(m[1]));
  const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) => stripTags(m[1]));

  const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  const mainText = stripTags(mainHtml);

  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
  const missingAlt = imgs.filter((m) => !/\balt="/i.test(m[1])).length;
  const emptyAltNonDecorative = imgs.filter((m) => /\balt=""/i.test(m[1]) && !/aria-hidden="true"/i.test(m[1])).length;

  const hrefs = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
  const internalTargets = new Set();
  for (const h of hrefs) {
    if (h.startsWith('/')) {
      const norm = normalizeUrlPath(h);
      if (norm && !norm.startsWith('/assets/') && !norm.startsWith('/images/') && norm !== '/rss.xml' && norm !== '/sitemap.xml') {
        internalTargets.add(norm);
        inLinks.set(norm, (inLinks.get(norm) || 0) + 1);
      }
    }
  }

  const ldTypes = [];
  let ldErrors = 0;
  for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1]);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of arr) {
        if (item['@type']) ldTypes.push(item['@type']);
      }
    } catch {
      ldErrors++;
    }
  }

  pages.push({
    urlPath,
    title,
    titleLen: title.length,
    desc,
    descLen: desc.length,
    canonical,
    expectedCanonical: urlPath === '/404' ? '' : `${siteUrl}${urlPath}`,
    robotsMeta,
    ogTitle: Boolean(ogTitle),
    ogImage: Boolean(ogImage),
    twitterCard: Boolean(twitterCard),
    lang,
    h1Count: h1s.length,
    h1: h1s[0] || '',
    h2Count: h2s.length,
    h3Count: h3s.length,
    chars: mainText.length,
    imgCount: imgs.length,
    missingAlt,
    emptyAltNonDecorative,
    outLinkCount: internalTargets.size,
    ldTypes,
    ldErrors,
    mainText,
  });
}

// Sitemap check
const sitemapPath = path.join(distDir, 'sitemap.xml');
const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
const sitemapLastmods = [...sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/gi)].map((m) => m[1].trim());
const uniqueLastmods = new Set(sitemapLastmods);

// Robots check
const robotsPath = path.join(distDir, 'robots.txt');
const robotsTxt = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : '';

// Duplicates
const titleGroups = {};
const descGroups = {};
for (const p of pages) {
  titleGroups[p.title] = (titleGroups[p.title] || []).concat(p.urlPath);
  descGroups[p.desc] = (descGroups[p.desc] || []).concat(p.urlPath);
}
const dupTitles = Object.entries(titleGroups).filter(([, urls]) => urls.length > 1);
const dupDescs = Object.entries(descGroups).filter(([, urls]) => urls.length > 1);

// Keyword cannibalization check on Title & H1
const coreKeywords = ['2026–2027机场推荐', '2026-2027机场推荐', '机场推荐', '机场排行榜', '机场排名', '2026机场推荐', '2027机场推荐', '稳定机场', '性价比机场', '便宜机场', '月付机场', 'Clash机场', 'IPLC', 'IEPL'];
const cannibalization = {};
for (const kw of coreKeywords) {
  const normKw = kw.replace(/[–—-]/g, '-');
  const matches = pages
    .filter((p) => p.urlPath !== '/404')
    .filter((p) => {
      const t = p.title.replace(/[–—-\s]/g, '').toLowerCase();
      const h = p.h1.replace(/[–—-\s]/g, '').toLowerCase();
      const k = normKw.replace(/[–—-\s]/g, '').toLowerCase();
      return t.includes(k) || h.includes(k);
    })
    .map((p) => ({ url: p.urlPath, title: p.title, h1: p.h1 }));
  if (matches.length > 1) cannibalization[kw] = matches;
}

// Similarity check (shingles of 12 chars)
function getShingles(text, size = 16) {
  const clean = text.replace(/\s+/g, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - size; i += 4) {
    set.add(clean.slice(i, i + size));
  }
  return set;
}
const shingleMap = pages.map((p) => ({ url: p.urlPath, shingles: getShingles(p.mainText) }));
const highSimilarity = [];
for (let i = 0; i < shingleMap.length; i++) {
  for (let j = i + 1; j < shingleMap.length; j++) {
    const a = shingleMap[i].shingles;
    const b = shingleMap[j].shingles;
    if (a.size < 20 || b.size < 20) continue;
    let inter = 0;
    for (const s of a) if (b.has(s)) inter++;
    const jaccard = inter / (a.size + b.size - inter);
    if (jaccard >= 0.25) {
      highSimilarity.push({ a: shingleMap[i].url, b: shingleMap[j].url, similarity: Number(jaccard.toFixed(3)) });
    }
  }
}

const summary = {
  totalPages: pages.length,
  sitemapUrlCount: sitemapLocs.length,
  uniqueSitemapLastmods: [...uniqueLastmods],
  robotsPresent: Boolean(robotsTxt),
  duplicateTitles: dupTitles,
  duplicateDescriptions: dupDescs,
  h1Issues: pages.filter((p) => p.h1Count !== 1).map((p) => ({ url: p.urlPath, h1Count: p.h1Count })),
  canonicalIssues: pages.filter((p) => p.urlPath !== '/404' && p.canonical !== p.expectedCanonical).map((p) => ({ url: p.urlPath, canonical: p.canonical, expected: p.expectedCanonical })),
  missingOgImageCount: pages.filter((p) => !p.ogImage).length,
  missingTwitterCardCount: pages.filter((p) => !p.twitterCard).length,
  jsonLdErrors: pages.filter((p) => p.ldErrors > 0).map((p) => p.urlPath),
  thinPagesUnder1000Chars: pages.filter((p) => p.urlPath !== '/404' && p.chars < 1000).map((p) => ({ url: p.urlPath, chars: p.chars })),
  lowInlinkPagesUnder3: pages.filter((p) => p.urlPath !== '/' && p.urlPath !== '/404' && (inLinks.get(p.urlPath) || 0) < 3).map((p) => ({ url: p.urlPath, inLinks: inLinks.get(p.urlPath) || 0 })),
  missingAltImgs: pages.filter((p) => p.missingAlt > 0 || p.emptyAltNonDecorative > 0).map((p) => ({ url: p.urlPath, missingAlt: p.missingAlt, emptyAltNonDecorative: p.emptyAltNonDecorative })),
  highSimilarityPairs: highSimilarity.sort((x, y) => y.similarity - x.similarity).slice(0, 20),
  cannibalizationSummary: Object.fromEntries(Object.entries(cannibalization).map(([k, v]) => [k, v.map((x) => x.url)])),
};

const outDir = path.resolve('audit');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'seo-audit-raw.json'), JSON.stringify({ summary, pages: pages.map(({ mainText, ...rest }) => ({ ...rest, inLinks: inLinks.get(rest.urlPath) || 0 })) }, null, 2));
console.log(JSON.stringify(summary, null, 2));
