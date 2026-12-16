import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}
const files = walk('dist');
const consoleRoutes = new Set([
  '/main-menu',
  '/about-me',
  '/technologies-view',
  '/work-experience',
]);
const pages = files.filter((path) => path.endsWith('.html'));
const expected = ['index.html', 'about/index.html', 'projects/index.html'];
for (const page of expected)
  assert.ok(existsSync(join('dist', page)), `Missing route: ${page}`);
assert.equal(pages.length, expected.length, 'Unexpected published HTML route');
assert.ok(
  !existsSync('dist/writing'),
  'Removed Writing pages must not be published',
);
const redirects = readFileSync('dist/_redirects', 'utf8');
assert.ok(redirects.includes('/writing /about/ 301'));
assert.ok(redirects.includes('/writing/* /about/ 301'));
for (const route of consoleRoutes) {
  assert.ok(
    redirects.includes(route + ' / 200'),
    'Missing console route: ' + route,
  );
}
assert.doesNotMatch(redirects, /^\s*\/\*\s/m, 'Catch-all would hide real 404s');
const headers = readFileSync('dist/_headers', 'utf8');
assert.ok(headers.includes("frame-ancestors 'none'"));
assert.ok(headers.includes('X-Content-Type-Options: nosniff'));
assert.doesNotMatch(headers, /script-src[^;]*unsafe-(?:inline|eval)/);
assert.match(
  headers,
  /\/assets\/\*\n  Cache-Control: public, max-age=31536000, immutable/,
);
for (const license of ['wii-portfolio', 'e1234', 'icon-artwork']) {
  const file = 'licenses/' + license + '.txt';
  assert.deepEqual(
    readFileSync('dist/' + file),
    readFileSync('public/' + file),
  );
}
for (const [page, bookmarks] of [
  ['about', ['beyond-work']],
  [
    'projects',
    [
      'personal-site',
      'edge-counter',
      'in-progress-title',
      'personal-assistant',
      'simulation-games',
    ],
  ],
]) {
  const html = readFileSync('dist/' + page + '/index.html', 'utf8');
  for (const id of bookmarks) {
    assert.equal(
      html.split('id="' + id + '"').length,
      2,
      'Missing or duplicate bookmark: ' + id,
    );
  }
}
assert.match(
  readFileSync('dist/licenses/dependencies.txt', 'utf8'),
  /\breact-icons\b/,
);
const home = readFileSync('dist/index.html', 'utf8');
assert.match(
  home,
  /<noscript>[\s\S]*href="\/about\/"[\s\S]*href="\/projects\/"[\s\S]*<\/noscript>/,
);
const base = 'https://pascalrhee.com';
let largest = 0;
for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  const route = '/' + path.replace(/^dist\//, '').replace(/index\.html$/, '');
  assert.ok(
    !/href="\/writing(?:\/|")/.test(html),
    'Removed Writing navigation',
  );
  assert.match(html, /<html[^>]+lang="en"/);
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `${route}: exactly one h1`,
  );
  assert.match(html, /<main[^>]+id="main"/);
  assert.match(html, /href="#main"/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="description"\s+content="[^"<>]+"/);
  assert.ok(
    html.includes(`rel="canonical" href="${base}${route}"`),
    `${route}: canonical`,
  );
  assert.ok(
    !/<(?:astro-island|iframe)\b/i.test(html),
    `${route}: unexpected client framework/embed`,
  );
  assert.ok(
    !/\son\w+=/i.test(html),
    `${route}: inline event handler violates CSP`,
  );
  for (const [, attrs, script] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    const source = attrs.match(/\bsrc="([^"]+)"/)?.[1];
    if (source) {
      assert.ok(
        source.startsWith('/assets/'),
        'Script must be a built local asset: ' + source,
      );
    } else if (script.trim()) {
      const hash = createHash('sha256').update(script).digest('base64');
      assert.ok(
        headers.includes(`'sha256-${hash}'`),
        `${route}: missing script CSP hash`,
      );
    }
  }
  for (const [, raw] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), base + route);
    assert.ok(
      ['https:', 'mailto:', 'tel:'].includes(url.protocol),
      `${route}: unsafe URL protocol`,
    );
    if (url.origin !== base || url.pathname.startsWith('/api/')) continue;
    if (!url.hash && consoleRoutes.has(url.pathname)) continue;
    const target = resolve('dist', '.' + decodeURIComponent(url.pathname));
    assert.ok(target.startsWith(resolve('dist')), 'Path escapes dist');
    const file =
      existsSync(target) && statSync(target).isFile()
        ? target
        : join(target, 'index.html');
    assert.ok(existsSync(file), `${route}: broken local link ${raw}`);
    if (url.hash && file.endsWith('.html')) {
      assert.ok(
        readFileSync(file, 'utf8').includes(
          `id="${decodeURIComponent(url.hash.slice(1))}"`,
        ),
        `${route}: missing fragment ${raw}`,
      );
    }
  }
  const size = gzipSync(html).byteLength;
  largest = Math.max(largest, size);
  assert.ok(
    size <= 30 * 1024,
    `${route}: compressed HTML exceeds 30 KiB budget`,
  );
}
const jsBytes = files
  .filter((path) => path.endsWith('.js'))
  .reduce((sum, path) => sum + gzipSync(readFileSync(path)).byteLength, 0);
assert.ok(
  jsBytes > 0 && jsBytes <= 120 * 1024,
  'External JS exceeds 120 KiB gzip budget',
);
console.log(
  `PASS: ${pages.length} HTML entry points, ${consoleRoutes.size} console routes, bookmarks, licenses, local links, and CSP. Largest HTML ${(largest / 1024).toFixed(1)} KiB gzip; JS ${(jsBytes / 1024).toFixed(1)} KiB gzip.`,
);
