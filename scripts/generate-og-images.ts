// scripts/generate-og-images.ts
// ────────────────────────────────────────────────────────────────────────
// Per-page OG images (P2-6). Extends the default-OG design (see
// generate-og-image.mjs) into page-specific variants: the homepage and
// the six tracker dimensions. Output lands in
// src/assets/images/og/<name>.png (versioned); pages point their
// openGraph.images at ~/assets/images/og/<name>.png so the asset pipeline
// resolves intrinsic dimensions.
//
// USAGE: npx tsx scripts/generate-og-images.ts
// Re-run after renaming any of the covered pages' titles.
//
// NOTE — the two pillar longforms (state-of-singapore-ai-2026 and
// aisg-explained) deliberately have NO per-post cover: their in-article
// hero images added confusion and no incremental information, so both
// posts fall back to the site-wide default OG (src/assets/images/
// og-default.png) for link previews.

import { mkdir } from 'node:fs/promises';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { resolve } from 'node:path';

import sharp from 'sharp';

import { dimensions } from '../src/data/tracker';

const root = process.cwd();
const outDir = resolve(root, 'src/assets/images/og');
const logoPath = resolve(root, 'src/assets/favicons/logo.png');
const logo = await readFile(logoPath);
const logoDataUrl = `data:image/png;base64,${logo.toString('base64')}`;

interface OgTarget {
  name: string;
  title: string;
  subtitle: string;
}

const targets: OgTarget[] = [
  { name: 'home', title: 'How Singapore responds to AI', subtitle: 'A long-term record: what the government said, did, and what changed.' },
  ...dimensions.map((d) => ({
    name: d.id,
    title: d.kind === 'quantified' ? (d.headlineEn ?? d.headline) : (d.badgeEn ?? d.badge),
    subtitle: d.titleEn ?? d.title,
  })),
];

function svgFor(t: OgTarget): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FCFCFA"/>
  <rect x="0" y="0" width="1200" height="8" fill="#C8102E"/>
  <image href="${logoDataUrl}" x="96" y="96" width="72" height="72"/>
  <text x="192" y="128" fill="#1A1A1A" font-family="'Source Serif 4', 'Noto Serif', Georgia, serif" font-size="34" font-weight="700">sgai</text>
  <text x="192" y="160" fill="#6B6B6B" font-family="Arial, Helvetica, sans-serif" font-size="22">Singapore AI Observatory</text>
  <line x1="96" y1="222" x2="1104" y2="222" stroke="#E4E2DC" stroke-width="2"/>
  <text x="96" y="322" fill="#1A1A1A" font-family="'Source Serif 4', 'Noto Serif', Georgia, serif" font-size="64" font-weight="700">
    <tspan x="96" dy="0">${t.title}</tspan>
  </text>
  <text x="96" y="392" fill="#4A4A4A" font-family="Arial, Helvetica, sans-serif" font-size="30">
    <tspan x="96" dy="0">${t.subtitle}</tspan>
  </text>
  <text x="96" y="540" fill="#8A8A8A" font-family="Arial, Helvetica, sans-serif" font-size="22">
    <tspan x="96" dy="0">sgai.md · Parliament · Policy · Data · Annual review</tspan>
  </text>
</svg>`;
}

await mkdir(outDir, { recursive: true });
for (const t of targets) {
  const out = path.join(outDir, `${t.name}.png`);
  await sharp(Buffer.from(svgFor(t))).png().toFile(out);
  process.stdout.write(`  ✓ ${path.relative(root, out)}\n`);
}
process.stdout.write(`Generated ${targets.length} OG images.\n`);
