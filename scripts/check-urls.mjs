#!/usr/bin/env node
/**
 * Published-URL guard. Runs automatically after every build (`postbuild`).
 *
 * Every URL the site has ever published is listed in src/data/lastmod.json
 * (update-lastmod.mjs adds new pages and never removes one). Google knows
 * those URLs, so each must still either:
 *   - exist as a page in dist/, or
 *   - be redirected (301) in public/_redirects to a page that exists.
 *
 * It also checks that no internal link on any built page points at a
 * missing page or file.
 *
 * Any failure stops the build with the URLs named. On Cloudflare that means
 * the broken version is never deployed and the live site stays as it was.
 *
 * Run on its own after a build: npm run check-urls
 */
import { readFileSync, existsSync, statSync, globSync } from 'node:fs';

const DIST = 'dist';
const published = Object.keys(JSON.parse(readFileSync('src/data/lastmod.json', 'utf8')));

const clean = (u) => (u.length > 1 ? u.replace(/\/+$/, '') : u);

// A path resolves if dist has it as a page (/x -> x.html or x/index.html) or as a file.
const resolves = (path) => {
  const p = clean(decodeURI(path));
  if (p === '/') return existsSync(`${DIST}/index.html`);
  if (existsSync(`${DIST}${p}.html`) || existsSync(`${DIST}${p}/index.html`)) return true;
  return existsSync(`${DIST}${p}`) && statSync(`${DIST}${p}`).isFile();
};

// public/_redirects: "<from> <to> [status]" per line. Splat sources (/x/*) match by prefix.
const redirects = existsSync('public/_redirects')
  ? readFileSync('public/_redirects', 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
      .map((l) => l.split(/\s+/))
      .map(([from, to]) => ({ from: clean(from), to }))
  : [];

const redirectFor = (route) =>
  redirects.find((r) => (r.from.endsWith('*') ? route.startsWith(r.from.slice(0, -1)) : r.from === route));

const problems = [];

// 1. Every published URL still works.
for (const route of published) {
  if (resolves(route)) continue;
  const r = redirectFor(route);
  if (!r) {
    problems.push(`${route}  — page is gone and has no redirect in public/_redirects`);
  } else if (r.to.startsWith('/') && !r.to.includes('*') && !r.to.includes(':') && !resolves(r.to.split(/[?#]/)[0])) {
    problems.push(`${route}  — redirects to ${r.to}, which does not exist`);
  }
}

// 2. Every redirect that points inside the site lands on a real page.
for (const r of redirects) {
  if (!r.to.startsWith('/') || r.to.includes('*') || r.to.includes(':')) continue;
  const target = r.to.split(/[?#]/)[0];
  if (!resolves(target)) problems.push(`_redirects: ${r.from} -> ${r.to}  — target does not exist`);
}

// 3. No internal link on any built page points at a missing page or file.
const broken = new Map();
const viaRedirect = new Map();
const note = (map, href, page) => (map.get(href) ?? map.set(href, new Set()).get(href)).add(page);
for (const file of globSync(`${DIST}/**/*.html`)) {
  const html = readFileSync(file, 'utf8');
  const page = file.slice(DIST.length).replace(/(\/index)?\.html$/, '') || '/';
  for (const [, href] of html.matchAll(/\shref="(\/(?!\/)[^"#?]*)/g)) {
    if (resolves(href)) continue;
    note(redirectFor(clean(href)) ? viaRedirect : broken, href, page);
  }
}
const where = (pages) => {
  const list = [...pages].sort();
  return list.length > 5 ? `${list.slice(0, 5).join(', ')} and ${list.length - 5} more` : list.join(', ');
};
for (const [href, pages] of broken) problems.push(`broken link ${href}  — on ${where(pages)}`);

// Links that only work through a redirect are not errors, but should be updated to the new URL.
for (const [href, pages] of viaRedirect) {
  console.warn(`Warning: internal link ${href} goes through a redirect — update it on ${where(pages)}`);
}

if (problems.length) {
  console.error(`\nURL check FAILED — ${problems.length} problem(s):\n  ${problems.join('\n  ')}\n`);
  console.error('A published URL must never break. Restore the page, or add a 301 in public/_redirects.\n');
  process.exit(1);
}
console.log(`URL check passed: all ${published.length} published URLs work, no broken internal links.`);
