import { isServiceSlug } from './services.ts';
export function resolveRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { kind: 'home' as const };
  if (path === '/privacy') return { kind: 'privacy' as const };
  const match = /^\/solutions\/([^/]+)$/.exec(path);
  if (match && isServiceSlug(match[1])) return { kind: 'solution' as const, slug: match[1] };
  return { kind: 'not-found' as const };
}
