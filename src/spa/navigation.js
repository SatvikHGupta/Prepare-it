import { useLocation, useNavigate, useSearchParams as useRR } from 'react-router';
import { useMemo } from 'react';

// stand-in for next/navigation so the existing components stay untouched
export function useRouter() {
  const nav = useNavigate();
  return useMemo(() => ({
    push: (to, o) => nav(to, { preventScrollReset: o?.scroll === false, state: o }),
    replace: (to, o) => nav(to, { replace: true, state: o }),
    back: () => nav(-1), forward: () => nav(1), refresh: () => location.reload(), prefetch() {},
  }), [nav]);
}
export const usePathname = () => useLocation().pathname;
export const useSearchParams = () => useRR()[0];
export class Signal extends Error { constructor(kind, to) { super(kind); this.kind = kind; this.to = to; } }
export const notFound = () => { throw new Signal('notFound'); };
export const redirect = (to) => { throw new Signal('redirect', to); };
export const permanentRedirect = redirect;
