import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PORTFOLIO_PATHS, PROJECT_SLUGS, EXPERTISE_SLUGS, inquirySlug } from '../shared/portfolio.ts';
import { resolveRoute } from '../shared/routes.ts';
import { cleanSource } from '../shared/attribution.ts';
import { isServiceSlug } from '../shared/services.ts';
test('portfolio public routes resolve with exact Vercel rewrites',()=>{
  const config = JSON.parse(readFileSync('vercel.json','utf8'));
  for(const path of PORTFOLIO_PATHS) {
    assert.notEqual(resolveRoute(path).kind,'not-found');
    assert.deepEqual(resolveRoute(path),resolveRoute(path+'/'));
    assert.ok(config.rewrites.some((r:{source:string})=>r.source===path));
    assert.ok(config.rewrites.some((r:{source:string})=>r.source===path+'/'));
  }
  for(const slug of PROJECT_SLUGS) assert.deepEqual(resolveRoute('/portfolio/'+slug),{kind:'project',slug});
});
test('expanded expertise routes map to an existing database inquiry category',()=>{
  for(const slug of EXPERTISE_SLUGS){
    assert.deepEqual(resolveRoute('/solutions/'+slug),{kind:'solution',slug});
    assert.ok(isServiceSlug(inquirySlug(slug)));
  }
});
test('unknown nested routes and attribution filtering remain safe',()=>{
  assert.equal(resolveRoute('/portfolio/not-real').kind,'not-found');
  assert.equal(resolveRoute('/portfolio/vouxr-rewards/extra').kind,'not-found');
  assert.equal(cleanSource('/contact?interest=business-systems&email=private%40example.com'),'/contact?interest=business-systems');
});

test('all four website project slugs resolve and preserve safe attribution',()=>{
  for(const slug of ['glyph-consulting','hiero-talent','majia-lee','hope-johnson']) {
    assert.ok(PROJECT_SLUGS.some(value=>value===slug));
    assert.deepEqual(resolveRoute('/portfolio/'+slug),{kind:'project',slug});
    assert.equal(cleanSource('/portfolio/'+slug+'?utm_source=linkedin&email=private%40example.com'),'/portfolio/'+slug+'?utm_source=linkedin');
  }
});
