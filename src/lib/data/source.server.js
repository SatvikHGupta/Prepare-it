import { parseLenient } from './lenient-json.js';

const BASE = 'https://prepare-it.pages.dev/data';
const SAFE = /^[A-Za-z0-9_\-./]+$/;

export class DataError extends Error {}
export const dataMode = () => 'remote';

// returns the file text, or null when the file does not exist
export async function readText(rel, { version } = {}) {
  if (!SAFE.test(rel) || rel.includes('..')) throw new DataError(`bad data path: ${rel}`);
  const v = version || (rel === 'manifest.json' ? '' : JSON.parse(await readText('manifest.json')).version);
  const res = await fetch(`${BASE}/${rel}${v ? `?v=${v}` : ''}`, v ? undefined : { cache: 'no-cache' });
  if (res.status === 404) return null;
  if (!res.ok) throw new DataError(`${rel} answered ${res.status}`);
  const text = await res.text();
  // Pages answers a missing file with index.html and status 200
  return text.trimStart().startsWith('<') ? null : text;
}

export async function readJson(rel, opts) {
  const text = await readText(rel, opts);
  return text == null ? null : parseLenient(text);
}
