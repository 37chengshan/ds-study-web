#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const checkPages = process.argv.includes('--check-pages');
const distDir = path.resolve(process.cwd(), 'dist');

function fail(msg) {
  console.error(`[verify-dist] FAIL: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(distDir)) fail('dist/ directory missing.');
if (!fs.existsSync(path.join(distDir, 'index.html'))) fail('dist/index.html missing.');

if (checkPages) {
  if (!fs.existsSync(path.join(distDir, '404.html'))) fail('dist/404.html missing for GitHub Pages.');
  if (!fs.existsSync(path.join(distDir, '.nojekyll'))) fail('dist/.nojekyll missing for GitHub Pages.');
}

const assetsDir = path.join(distDir, 'assets');
if (!fs.existsSync(assetsDir)) fail('dist/assets/ directory missing.');

const files = fs.readdirSync(assetsDir);
let totalRaw = 0;
let totalGzip = 0;
let woffCount = 0;
const rows = [];

for (const name of files) {
  if (name.endsWith('.woff')) woffCount++;
  const fp = path.join(assetsDir, name);
  const st = fs.statSync(fp);
  if (!st.isFile()) continue;
  const buf = fs.readFileSync(fp);
  const raw = buf.byteLength;
  const gz = name.endsWith('.woff2') ? raw : gzipSync(buf, { level: 9 }).byteLength;
  totalRaw += raw;
  totalGzip += gz;
  rows.push({ name, raw, gz });
}

if (woffCount > 0) fail(`Found ${woffCount} legacy .woff files; expected 0.`);

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
console.log(`[verify-dist] PASS: ${rows.length} assets, ${kb(totalRaw)} raw / ${kb(totalGzip)} transfer`);
for (const r of rows.sort((a, b) => b.gz - a.gz).slice(0, 8)) {
  console.log(`  - ${r.name}: ${kb(r.raw)} raw (${kb(r.gz)} gz)`);
}
