import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SERVICE_CATALOG, ALLOWED_SERVICES } from '../shared/services.ts';
import { resolveRoute } from '../shared/routes.ts';
import { cleanSource } from '../shared/attribution.ts';
import { readFileSync } from 'node:fs';
test('all catalog routes and privacy resolve', () => {
  assert.deepEqual(resolveRoute('/'), { kind: 'home' });
  assert.deepEqual(resolveRoute('/privacy/'), { kind: 'privacy' });
  for (const slug of Object.keys(SERVICE_CATALOG)) assert.deepEqual(resolveRoute('/solutions/' + slug + '/'), { kind: 'solution', slug });
});
test('invalid routes are not treated as valid services', () => {
  for (const p of ['/solutions/unknown', '/solutions/ghl-automation/extra', '/unknown', '/solutions/__proto__']) assert.equal(resolveRoute(p).kind, 'not-found');
});
test('source attribution strips arbitrary query parameters and unsafe paths', () => {
  assert.equal(cleanSource('/?utm_source=linkedin&email=person%40example.com'), '/?utm_source=linkedin');
  assert.equal(cleanSource('//example.com'), '/');
  assert.equal(cleanSource('/private'), '/');
});
test('database service constraint matches shared catalog and Vercel routes', () => {
  const sql = readFileSync('database/portfolio_leads_setup.sql', 'utf8');
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  for (const name of ALLOWED_SERVICES) assert.ok(sql.includes("'" + name + "'"));
  for (const slug of Object.keys(SERVICE_CATALOG)) assert.ok(config.rewrites.some((r: { source: string }) => r.source === '/solutions/' + slug));
});
