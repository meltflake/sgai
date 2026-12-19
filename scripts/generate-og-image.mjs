import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const output = path.join(root, 'src/assets/images/og-default.png');
const logoPath = path.join(root, 'src/assets/favicons/logo.png');
const logo = await readFile(logoPath);
const logoDataUrl = `data:image/png;base64,${logo.toString('base64')}`;

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FCFCFA"/>
  <rect x="0" y="0" width="1200" height="8" fill="#C8102E"/>
  <image href="${logoDataUrl}" x="96" y="96" width="72" height="72"/>
  <text x="192" y="128" fill="#1A1A1A" font-family="'Source Serif 4', 'Noto Serif', Georgia, serif" font-size="34" font-weight="700">sgai</text>
  <text x="192" y="160" fill="#6B6B6B" font-family="Arial, Helvetica, sans-serif" font-size="22">Singapore AI Observatory</text>
  <line x1="96" y1="222" x2="1104" y2="222" stroke="#E4E2DC" stroke-width="2"/>
  <text x="96" y="322" fill="#1A1A1A" font-family="'Source Serif 4', 'Noto Serif', Georgia, serif" font-size="64" font-weight="700">
    <tspan x="96" dy="0">How Singapore responds to AI</tspan>
  </text>
  <text x="96" y="392" fill="#4A4A4A" font-family="Arial, Helvetica, sans-serif" font-size="30">
    <tspan x="96" dy="0">A long-term record: what the government said, did, and what changed.</tspan>
  </text>
  <text x="96" y="540" fill="#8A8A8A" font-family="Arial, Helvetica, sans-serif" font-size="22">
    <tspan x="96" dy="0">sgai.md · Parliament · Policy · Data · Annual review</tspan>
  </text>
</svg>`;

await mkdir(path.dirname(output), { recursive: true });
await sharp(Buffer.from(svg)).png().toFile(output);
console.log(`Generated ${path.relative(root, output)}`);
