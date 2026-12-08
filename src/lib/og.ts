import { Resvg } from '@resvg/resvg-js';
import type { Locale } from './i18n';
import { PERSONA, SITE } from './site';

export interface OgCardInput {
  title: string;
  subtitle: string;
  badge: string;
  locale: Locale;
  footerLabel?: string;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function charWidthUnits(ch: string): number {
  const code = ch.codePointAt(0) ?? 0;
  if (
    (code >= 0x4e00 && code <= 0x9fff) ||
    (code >= 0x3040 && code <= 0x30ff) ||
    (code >= 0xff00 && code <= 0xffef)
  ) {
    return 1.0;
  }
  return 0.56;
}

function wrapText(text: string, maxUnits: number, maxLines: number): string[] {
  const lines: string[] = [];
  let current = '';
  let units = 0;

  for (const ch of text.trim()) {
    const w = charWidthUnits(ch);
    if (units + w > maxUnits && current.length > 0) {
      // Avoid breaking inside ASCII words when possible
      const lastSpace = current.lastIndexOf(' ');
      if (lastSpace > current.length * 0.5 && w < 0.8) {
        lines.push(current.slice(0, lastSpace).trimEnd());
        current = current.slice(lastSpace + 1) + ch;
        units = Array.from(current).reduce((sum, c) => sum + charWidthUnits(c), 0);
      } else {
        lines.push(current.trimEnd());
        current = ch === ' ' ? '' : ch;
        units = current ? w : 0;
      }
      if (lines.length >= maxLines) {
        const last = lines[maxLines - 1] ?? '';
        lines[maxLines - 1] = last.slice(0, Math.max(1, last.length - 1)) + '…';
        return lines;
      }
    } else {
      current += ch;
      units += w;
    }
  }

  if (current.trim().length > 0 && lines.length < maxLines) {
    lines.push(current.trimEnd());
  }

  return lines;
}

export function renderOgImagePng(input: OgCardInput): Buffer {
  const persona = PERSONA[input.locale];
  const titleLines = wrapText(input.title, 18, 2);
  const subtitleLines = wrapText(input.subtitle, 38, 2);

  const fontStack =
    'Segoe UI, Microsoft YaHei, Noto Sans CJK SC, Noto Sans CJK JP, PingFang SC, Yu Gothic, sans-serif';

  const titleStartY = titleLines.length === 1 ? 268 : 242;
  const titleElements = titleLines
    .map(
      (line, idx) =>
        `<text x="80" y="${titleStartY + idx * 72}" fill="#f4f4f5" font-size="56" font-weight="700" font-family="${fontStack}">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  const subtitleStartY = titleStartY + titleLines.length * 72 + 24;
  const subtitleElements = subtitleLines
    .map(
      (line, idx) =>
        `<text x="80" y="${subtitleStartY + idx * 38}" fill="#a1a1aa" font-size="26" font-weight="400" font-family="${fontStack}">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#09090b"/>
      <stop offset="100%" stop-color="#111118"/>
    </linearGradient>
    <radialGradient id="glowA" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 90) rotate(32) scale(620 420)">
      <stop offset="0%" stop-color="#2563eb" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1030 520) rotate(-25) scale(520 340)">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4f46e5" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accentLine" x1="80" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glowA)"/>
  <rect width="1200" height="630" fill="url(#glowB)"/>

  <rect x="32" y="32" width="1136" height="566" rx="24" stroke="rgba(255,255,255,0.1)" stroke-width="1.5" fill="rgba(255,255,255,0.015)"/>

  <!-- Top Brand Header -->
  <g transform="translate(80, 74)">
    <rect width="48" height="48" rx="12" fill="#18181b" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
    <circle cx="23" cy="23" r="10.5" stroke="#f4f4f5" stroke-width="3.5"/>
    <path d="M27 27L35.5 35.5" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
    <text x="64" y="32" fill="#f4f4f5" font-size="24" font-weight="700" letter-spacing="1.5" font-family="${fontStack}">${escapeXml(SITE.brand)}</text>
  </g>

  <!-- Section Badge -->
  <rect x="860" y="78" width="260" height="40" rx="20" fill="rgba(96,165,250,0.14)" stroke="rgba(96,165,250,0.35)" stroke-width="1"/>
  <text x="990" y="105" text-anchor="middle" fill="#93c5fd" font-size="18" font-weight="600" font-family="${fontStack}">${escapeXml(input.badge)}</text>

  <!-- Main Title & Subtitle -->
  ${titleElements}
  ${subtitleElements}

  <!-- Bottom Divider & Meta -->
  <rect x="80" y="514" width="1040" height="1" fill="rgba(255,255,255,0.1)"/>
  <rect x="80" y="513" width="180" height="3" rx="1.5" fill="url(#accentLine)"/>

  <text x="80" y="556" fill="#e4e4e7" font-size="21" font-weight="600" font-family="${fontStack}">${escapeXml(persona.name)} · ${escapeXml(persona.handle)}</text>
  <text x="1120" y="556" text-anchor="end" fill="#71717a" font-size="20" font-weight="500" font-family="${fontStack}">${escapeXml(input.footerLabel ?? 'qinvnb.github.io')}</text>
</svg>`;

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    font: {
      loadSystemFonts: true,
      defaultFontFamily: 'Segoe UI',
    },
  });

  const pngData = resvg.render();
  return Buffer.from(pngData.asPng());
}
