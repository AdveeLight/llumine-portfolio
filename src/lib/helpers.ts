// Small helpers shared by templates.

/** Escape HTML, then turn *word* into <em>word</em> (italic serif emphasis). */
export function emphasize(text: string): string {
  const safe = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const TONES = ['cream', 'ink', 'blue', 'violet', 'orange'] as const;
export type Tone = (typeof TONES)[number];

/** A contrasting tone for placeholder panels, so they stand out on the page field. */
export function panelTone(page: string): Tone {
  const map: Record<string, Tone> = {
    cream: 'orange',
    ink: 'violet',
    blue: 'ink',
    violet: 'orange',
    orange: 'ink',
  };
  return map[page] ?? 'ink';
}

/** Placeholder tile colours, cycled by position. Replaced by real covers. */
export const TILE_TONES: Tone[] = ['orange', 'blue', 'violet'];

// ---------- Brand colour pages ----------
const CREAM = '#f7f3ea';
const INK = '#111111';

export const hexOk = (h?: string | null): h is string => !!h && /^#[0-9a-fA-F]{6}$/.test(h.trim());

const toRgb = (h: string) => {
  const x = h.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
};
export function luminance(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
export function mixHex(a: string, b: string, t: number) {
  const A = toRgb(a), B = toRgb(b);
  return '#' + A.map((v, i) => Math.round(v * t + B[i] * (1 - t)).toString(16).padStart(2, '0')).join('');
}
function hueSat(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return { h: 0, s: 0 };
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  const l = (max + min) / 2;
  return { h, s: d / (1 - Math.abs(2 * l - 1)) };
}

/** Text colour for a swatch or panel of this colour. */
export const readableOn = (hex: string) => (contrast(hex, INK) >= contrast(hex, CREAM) ? INK : CREAM);

/** Turn a brand colour into a full page theme: text, muted text and inverted pills, all AA-checked. */
export function brandTheme(bg: string, mode: 'auto' | 'light' | 'dark' = 'auto') {
  bg = bg.trim().toLowerCase();
  const pool = mode === 'light' ? [CREAM] : mode === 'dark' ? [INK] : [CREAM, INK];
  let fg = pool.sort((a, b) => contrast(bg, b) - contrast(bg, a))[0];
  if (contrast(bg, fg) < 4.5 && mode === 'auto') {
    const alt = ['#ffffff', '#000000'].sort((a, b) => contrast(bg, b) - contrast(bg, a))[0];
    if (contrast(bg, alt) > contrast(bg, fg)) fg = alt;
  }
  let muted = fg;
  for (const t of [0.78, 0.86, 0.92, 1]) {
    const m = mixHex(fg, bg, t);
    if (contrast(bg, m) >= 4.5) { muted = m; break; }
  }
  const { h, s } = hueSat(bg);
  return {
    bg, fg, muted,
    pillBg: fg, pillFg: bg,
    ratio: contrast(bg, fg),
    isDark: luminance(fg) > luminance(bg),
    orangeish: s > 0.45 && h >= 5 && h <= 45,
  };
}
export type BrandTheme = ReturnType<typeof brandTheme>;
export const themeStyle = (t: BrandTheme) =>
  `--bg:${t.bg};--fg:${t.fg};--muted:${t.muted};--pill-bg:${t.pillBg};--pill-fg:${t.pillFg};`;

/** Column spans (out of 6) for the Work grid: first four tiles 2-up, then 3-up. Few projects stay 3-up. */
export function workSpans(n: number): number[] {
  if (n <= 3) return Array(n).fill(2);
  const out: number[] = [];
  for (let i = 0; i < Math.min(4, n); i++) out.push(3);
  const r = n - 4;
  const full = r - (r % 3);
  for (let i = 0; i < full; i++) out.push(2);
  if (r % 3 === 1) out.push(6);
  if (r % 3 === 2) out.push(3, 3);
  return out;
}
