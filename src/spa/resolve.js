import { cloneElement, createElement, Fragment, isValidElement } from 'react';

// the browser cannot render async components, so await them all before React sees the tree
export async function resolve(node) {
  if (Array.isArray(node)) return Promise.all(node.map(resolve));
  if (!isValidElement(node)) return node;
  if (node.type?.constructor?.name === 'AsyncFunction') {
    return createElement(Fragment, { key: node.key }, await resolve(await node.type(node.props)));
  }
  const changed = {};
  for (const [k, v] of Object.entries(node.props)) {
    if (k !== 'children' && !isValidElement(v)) continue;
    const r = await resolve(v);
    if (r !== v) changed[k] = r;
  }
  if (!Object.keys(changed).length) return node;
  const { children, ...rest } = changed;
  if (!('children' in changed)) return cloneElement(node, rest);
  return cloneElement(node, rest, ...(Array.isArray(children) ? children : [children]));
}
