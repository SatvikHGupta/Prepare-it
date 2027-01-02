import { parseLenient } from './lenient-json.js';
import { memo } from './memo.js';

const BASE = 'https://prepare-it.pages.dev/data';
const SAFE = /^[A-Za-z0-9_\-./]+$/;

export class DataError extends Error {}
export const dataMode = () => 'remote';

async function fetchText(rel, v) {
  let res;
  let text;
  try {
    res = await fetch(`${BASE}/${rel}${v ? `?v=${v}` : ''}`, v ? undefined : { cache: 'no-cache' });
    if (res.status === 404) return null;
    if (!res.ok) throw new DataError(`${rel} answered ${res.status}`);
    text = await res.text();
  } catch (err) {
    if (err instanceof DataError) throw err;
    // fetch rejects for a content blocker and for a network failure alike; the page cannot tell them apart
    throw Object.assign(new DataError(`${rel} could not be requested`), { unreachable: true });
  }
  // Pages answers a missing file with index.html and status 200
  return text.trimStart().startsWith('<') ? null : text;
}

// every file is versioned by the manifest, so it is requested once and shared
const manifestText = () => memo('manifest-text', 5 * 60 * 1000, () => fetchText('manifest.json', ''));

// returns the file text, or null when the file does not exist
export async function readText(rel, { version } = {}) {
  if (!SAFE.test(rel) || rel.includes('..')) throw new DataError(`bad data path: ${rel}`);
  if (rel === 'manifest.json') return manifestText();
  // without a manifest the other files are still readable, just revalidated instead of versioned
  const v = version || (await manifestText().then((t) => JSON.parse(t).version).catch(() => ''));
  return fetchText(rel, v);
}

export async function readJson(rel, opts) {
  const text = await readText(rel, opts);
  return text == null ? null : parseLenient(text);
}
