#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve(process.cwd(), 'dist-offline/index.html');
const outDir = path.resolve(process.cwd(), 'offline');
const dest = path.join(outDir, '数据结构背题站_离线版.html');

if (!fs.existsSync(src)) {
  console.error('dist-offline/index.html not found. Run vite build --config vite.offline.config.ts first.');
  process.exit(1);
}

let html = fs.readFileSync(src, 'utf8');
// Remove external favicon link that could show a broken icon on file://, inline data SVG favicon instead
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="16" fill="#FAF9F5" stroke="#E1DED3" stroke-width="2"/><circle cx="32" cy="18" r="7" fill="#B54224"/><circle cx="18" cy="44" r="6.5" fill="#2B2A27"/><circle cx="46" cy="44" r="6.5" fill="#3D6B4F"/><path d="M28 24 L21 38 M36 24 L43 38" stroke="#6B6860" stroke-width="3" stroke-linecap="round"/></svg>`;
const dataUri = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;
html = html.replace(/<link[^>]+rel="icon"[^>]*>/i, `<link rel="icon" type="image/svg+xml" href="${dataUri}" />`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(dest, html, 'utf8');
const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Offline single-file bundle ready -> ${dest} (${kb} KB)`);
