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
