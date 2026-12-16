import { resolveRoute } from './routes.ts';
export const ATTRIBUTION_KEYS = ['solution', 'interest', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
export function cleanSource(value: string): string {
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\') || value.length > 350) return '/';
  const url = new URL(value, 'https://portfolio.invalid');
  const result = new URLSearchParams();
  for (const key of ATTRIBUTION_KEYS) {
    const entry = url.searchParams.get(key);
    if (entry && /^[a-zA-Z0-9_.~ -]{1,80}$/.test(entry)) result.set(key, entry);
  }
  const query = result.toString();
  const path = !['not-found','admin'].includes(resolveRoute(url.pathname).kind) ? url.pathname : '/';
  return (path + (query ? '?' + query : '')).slice(0, 350);
}
