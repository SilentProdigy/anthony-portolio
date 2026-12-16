import { isServiceSlug } from './services.ts';
import { isProjectSlug, isExpertiseSlug } from './portfolio.ts';
import { ADMIN_PAGES } from './admin.ts';
export function resolveRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { kind: 'home' as const };
  if (path === '/privacy') return { kind: 'privacy' as const };
  if (path === '/about') return { kind: 'about' as const };
  if (path === '/portfolio') return { kind: 'portfolio' as const };
  if (path === '/thank-you') return { kind: 'thank-you' as const };
  if (path === '/contact') return { kind: 'contact' as const };
  if(path==='/admin')return {kind:'admin' as const,page:'dashboard'};
  const admin=/^\/admin\/([^/]+)$/.exec(path);
  if(admin&&ADMIN_PAGES.some(page=>page===admin[1]))return {kind:'admin' as const,page:admin[1]};
  const project = /^\/portfolio\/([^/]+)$/.exec(path);
  if (project && isProjectSlug(project[1])) return { kind: 'project' as const, slug: project[1] };
  const match = /^\/solutions\/([^/]+)$/.exec(path);
  if (match && (isServiceSlug(match[1]) || isExpertiseSlug(match[1]))) return { kind: 'solution' as const, slug: match[1] };
  return { kind: 'not-found' as const };
}
