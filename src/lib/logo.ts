import { existsSync, readFileSync } from 'node:fs';

/** Reads public/logo.svg (a single-colour wordmark) at build time. */
export function readLogo(): { box: string; path: string; w: number; h: number } | null {
  try {
    if (!existsSync('public/logo.svg')) return null;
    const svg = readFileSync('public/logo.svg', 'utf8');
    const box = svg.match(/viewBox="([^"]+)"/)?.[1] ?? '';
    const path = svg.match(/ d="([^"]+)"/)?.[1] ?? '';
    const [, , w, h] = box.split(/\s+/).map(Number);
    return box && path && w && h ? { box, path, w, h } : null;
  } catch {
    return null;
  }
}
