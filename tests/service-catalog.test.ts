import { SNAPSHOT_SERVICES } from '../app/lib/service-catalog.snapshot.ts';
import {
  buildCatalog,
  serializeCatalogMarkdown,
  type ApiService,
} from '../app/lib/service-catalog.ts';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const svc = (
  name: string,
  over: Partial<NonNullable<ApiService['spec']>> = {},
  deps: string[] = []
): ApiService => ({
  metadata: { name },
  spec: {
    displayName: name.toUpperCase(),
    serviceName: `${name}.example.com`,
    description: '  A   service. ',
    phase: 'Published',
    enablementPolicy: { mode: 'SelfService' },
    dependencies: deps.map((d) => ({ serviceRef: { name: d } })),
    ...over,
  },
});

test('keeps published self-service services, sorted, with dependency display names', () => {
  const out = buildCatalog([svc('zeta', {}, ['alpha']), svc('alpha')]);
  assert.deepEqual(
    out.map((s) => s.name),
    ['ALPHA', 'ZETA']
  );
  assert.deepEqual(out[1].dependencies, ['ALPHA']);
  assert.equal(out[0].description, 'A service.');
});

test('drops gated, unpublished and incomplete services', () => {
  const out = buildCatalog([
    svc('open'),
    svc('beta', { enablementPolicy: { mode: 'GatedByProvider' } }),
    svc('draft', { phase: 'Draft' }),
    svc('keyless', { serviceName: undefined }),
    { spec: { serviceName: 'x', phase: 'Published' } },
  ]);
  assert.deepEqual(
    out.map((s) => s.id),
    ['open']
  );
});

test('a public service never lists a gated, unpublished or unknown dependency', () => {
  const out = buildCatalog([
    svc('open', {}, ['alpha', 'secret-beta', 'secret-draft', 'ghost']),
    svc('alpha'),
    svc('secret-beta', { enablementPolicy: { mode: 'GatedByProvider' } }),
    svc('secret-draft', { phase: 'Draft' }),
  ]);
  const open = out.find((s) => s.id === 'open');
  assert.deepEqual(open?.dependencies, ['ALPHA']);
  const text = JSON.stringify(out);
  for (const hidden of ['SECRET-BETA', 'SECRET-DRAFT', 'secret-beta', 'secret-draft', 'ghost']) {
    assert.ok(!text.includes(hidden), `${hidden} must not appear`);
  }
});

test('markdown lists each service with its key and dependencies', () => {
  const compute = SNAPSHOT_SERVICES.find((s) => s.serviceName === 'compute.datumapis.com');
  assert.ok(compute, 'the snapshot lists Compute');
  const md = serializeCatalogMarkdown({
    services: [{ ...compute }],
    source: 'snapshot',
    updatedAt: '2026-12-03T00:00:00.000Z',
  });
  assert.match(md, /^# Datum Service Catalog/);
  assert.match(md, /## Compute\n\n- Service name: `compute\.datumapis\.com`/);
  assert.match(md, /Also enabled with it: Network Services/);
});

test('the snapshot only holds public, well-formed services', () => {
  assert.ok(SNAPSHOT_SERVICES.length > 0);
  for (const s of SNAPSHOT_SERVICES) {
    assert.match(s.serviceName, /\./);
    assert.ok(s.name && s.description);
  }
});
