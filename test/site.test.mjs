// Post-build checks for the generated static site in dist/. Run `npm run build` then `npm test`.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const DIST_DIR = fileURLToPath(new URL('../dist', import.meta.url));

function collectHtmlFiles(dir, prefix = '') {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = prefix ? `${prefix}/${entry}` : entry;
    if (statSync(full).isDirectory()) {
      results.push(...collectHtmlFiles(full, rel));
    } else if (entry.endsWith('.html')) {
      results.push(rel);
    }
  }
  return results;
}

function served(routePath) {
  const clean = routePath.split(/[?#]/)[0];
  const trimmed = clean.replace(/^\/+|\/+$/g, '');
  if (!trimmed) return existsSync(join(DIST_DIR, 'index.html'));
  return (
    existsSync(join(DIST_DIR, trimmed)) ||
    existsSync(join(DIST_DIR, `${trimmed}.html`)) ||
    existsSync(join(DIST_DIR, trimmed, 'index.html'))
  );
}

const htmlFiles = existsSync(DIST_DIR) ? collectHtmlFiles(DIST_DIR) : [];

test('dist output exists and includes all EN and ES routes, feeds, and metadata', () => {
  assert.ok(existsSync(DIST_DIR), 'dist/ directory must exist (run npm run build first)');

  const expectedRoutes = [
    '/',
    '/blog',
    '/blog/hello-world',
    '/projects',
    '/about',
    '/rss.xml',
    '/es',
    '/es/blog',
    '/es/blog/hello-world',
    '/es/projects',
    '/es/about',
    '/es/rss.xml',
    '/404.html',
    '/robots.txt',
    '/sitemap-index.xml',
    '/site.webmanifest',
  ];

  for (const route of expectedRoutes) {
    assert.ok(served(route), `Missing route or asset: ${route}`);
  }
});

test('every generated HTML page has valid lang, title, and no broken internal links or assets', () => {
  assert.ok(htmlFiles.length > 0, 'Expected generated HTML files in dist/');

  for (const relPath of htmlFiles) {
    const html = readFileSync(join(DIST_DIR, relPath), 'utf8');
    const expectedLang = relPath.startsWith('es/') ? 'es' : 'en';

    assert.match(html, new RegExp(`<html lang="${expectedLang}">`), `${relPath}: expected lang="${expectedLang}"`);
    assert.match(html, /<title>[^<]+<\/title>/, `${relPath}: missing <title>`);
    assert.doesNotMatch(html, /dev\.to\/adrhem/i, `${relPath}: should not link to dev.to`);

    for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      if (target.startsWith('//')) continue;
      assert.ok(served(target), `${relPath}: broken internal target ${target}`);
    }

    for (const [, audioSrc] of html.matchAll(/<audio[^>]*\ssrc="([^"]+)"/g)) {
      assert.match(audioSrc, /^https:\/\//, `${relPath}: audio src should be HTTPS (${audioSrc})`);
    }
  }
});

test('home pages include GitHub, LinkedIn, and YouTube links and valid manifest icons', () => {
  for (const page of ['index.html', 'es/index.html']) {
    const html = readFileSync(join(DIST_DIR, page), 'utf8');
    assert.ok(html.includes('https://github.com/adrhem'), `${page}: missing GitHub link`);
    assert.ok(html.includes('https://www.linkedin.com/in/adrhem/'), `${page}: missing LinkedIn link`);
    assert.ok(html.includes('https://www.youtube.com/@bincatme'), `${page}: missing YouTube link`);
  }

  const manifest = JSON.parse(readFileSync(join(DIST_DIR, 'site.webmanifest'), 'utf8'));
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
  for (const icon of manifest.icons) {
    assert.ok(served(icon.src), `manifest icon missing: ${icon.src}`);
  }
});
