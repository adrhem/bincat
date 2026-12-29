// Basic static site checks for bincat.me. Run with `node --test`.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const PUBLIC = new URL('../public/', import.meta.url);
const read = (path) => readFileSync(new URL(path, PUBLIC), 'utf8');
const pages = readdirSync(PUBLIC).filter((file) => file.endsWith('.html'));

function served(path) {
  const clean = path.split(/[?#]/)[0];
  const file = clean === '/' ? 'index.html' : clean.slice(1);
  return existsSync(new URL(file, PUBLIC)) || existsSync(new URL(`${file}.html`, PUBLIC));
}

test('home page exists and has a title', () => {
  assert.ok(served('/'), '/');
  assert.match(read('index.html'), /<title>[^<]+<\/title>/);
});

test('every local link and asset in HTML pages exists', () => {
  for (const page of pages) {
    for (const [, path] of read(page).matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(served(path), `${page}: ${path}`);
    }
  }
});

test('site.webmanifest is valid JSON and its icons exist', () => {
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
  for (const icon of manifest.icons) {
    assert.ok(served(icon.src), `manifest icon: ${icon.src}`);
  }
});
