// tiny in-process cache with a ttl and one shared in-flight promise per key
const store = new Map();

export function memo(key, ttlMs, loader, max = 400) {
  const hit = store.get(key);
  const now = Date.now();
  if (hit && hit.exp > now) return hit.p;
  const p = Promise.resolve()
    .then(loader)
    .catch((err) => {
      if (store.get(key)?.p === p) store.delete(key);
      throw err;
    });
  store.set(key, { p, exp: now + ttlMs });
  // the cap counts only keys of the same kind (shard:, entity:), so a small cache never evicts the manifest
  const group = key.split(':')[0];
  const same = [...store.keys()].filter((k) => k.split(':')[0] === group);
  if (same.length > max) store.delete(same[0]);
  return p;
}
