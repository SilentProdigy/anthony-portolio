export const PROJECT_SLUGS = ['vouxr-rewards', 'fleet-tracker', 'eagles-wings-pos', 'glyph-consulting', 'hiero-talent', 'majia-lee', 'hope-johnson'] as const;
export const EXPERTISE_SLUGS = ['business-systems', 'ai-integrations'] as const;
export const PORTFOLIO_PATHS = ['/about', '/portfolio', '/contact', ...PROJECT_SLUGS.map(slug => '/portfolio/' + slug), ...EXPERTISE_SLUGS.map(slug => '/solutions/' + slug)];
export function isProjectSlug(slug: string): boolean { return PROJECT_SLUGS.some(value => value === slug); }
export function isExpertiseSlug(slug: string): boolean { return EXPERTISE_SLUGS.some(value => value === slug); }
export function inquirySlug(slug: string): string { return isExpertiseSlug(slug) ? 'web-development' : slug; }
