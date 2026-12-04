// Server-only: reads the Service Catalog from the Datum platform API, signed in as a
// service account, and falls back to the committed snapshot. The account needs platform-wide
// read on `services.miloapis.com` Service (cluster scope, not a project role).
import {
  createTokenSource,
  parseCredentials,
  type ServiceAccountCredentials,
} from './datum-service-account.ts';
import { SNAPSHOT_SERVICES, SNAPSHOT_TAKEN_AT } from './service-catalog.snapshot.ts';
import {
  buildCatalog,
  type ApiService,
  type CatalogService,
  type ServiceCatalog,
} from './service-catalog.ts';

const SERVICES_PATH = '/apis/services.miloapis.com/v1alpha1/services';
// The catalog changes only when a service ships.
const CACHE_TTL_MS = 10 * 60 * 1000;
// After a failed read, try the API again this much later.
const RETRY_MS = 60 * 1000;
// Pages are rendered per request, so a slow API must not hold them up for long.
const LOAD_TIMEOUT_MS = 5000;

let tokenSource: { apiEndpoint: string; getToken: () => Promise<string> } | undefined;

function getTokenSource() {
  if (tokenSource) return tokenSource;
  // Prefer a dedicated secret; the website's newsletter account is the shared fallback.
  const raw = process.env.SERVICE_CATALOG_SA_CREDENTIALS || process.env.NEWSLETTER_SA_CREDENTIALS;
  if (!raw) throw new Error('No service account credentials in the environment');
  const creds: ServiceAccountCredentials = parseCredentials(raw, {
    apiEndpoint: process.env.API_URL || 'https://api.datum.net',
  });
  tokenSource = {
    apiEndpoint: creds.api_endpoint.replace(/\/$/, ''),
    getToken: createTokenSource(creds),
  };
  return tokenSource;
}

async function loadFromApi(): Promise<CatalogService[]> {
  const { apiEndpoint, getToken } = getTokenSource();
  const response = await fetch(`${apiEndpoint}${SERVICES_PATH}`, {
    headers: { Authorization: `Bearer ${await getToken()}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(LOAD_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GET ${SERVICES_PATH} answered ${response.status}`);
  const body = (await response.json()) as { items?: unknown };
  if (!Array.isArray(body.items)) throw new Error('Service list has no items');
  const services = buildCatalog(body.items as ApiService[]);
  // An empty list means a bad read, not a catalog with nothing in it.
  if (services.length === 0) throw new Error('Service list has no public services');
  return services;
}

const snapshot = (): ServiceCatalog => ({
  services: [...SNAPSHOT_SERVICES],
  source: 'snapshot',
  updatedAt: SNAPSHOT_TAKEN_AT,
});

let cached: { catalog: ServiceCatalog; expiresAt: number } | undefined;
let inflight: Promise<ServiceCatalog> | undefined;
let lastWarnAt = 0;

async function refresh(): Promise<ServiceCatalog> {
  try {
    const catalog: ServiceCatalog = {
      services: await loadFromApi(),
      source: 'api',
      updatedAt: new Date().toISOString(),
    };
    cached = { catalog, expiresAt: Date.now() + CACHE_TTL_MS };
    return catalog;
  } catch (error) {
    // Log at most once a minute, and never the credentials.
    if (Date.now() - lastWarnAt > RETRY_MS) {
      lastWarnAt = Date.now();
      console.warn(
        `Service catalog: using the ${cached ? 'last good read' : 'snapshot'}:`,
        error instanceof Error ? error.message : String(error)
      );
    }
    // Keep serving the last good API read rather than dropping to the older snapshot.
    const fallback = cached?.catalog ?? snapshot();
    cached = { catalog: fallback, expiresAt: Date.now() + RETRY_MS };
    return fallback;
  }
}

/** The catalog, from cache when fresh. Never throws. */
export function getServiceCatalog(): Promise<ServiceCatalog> {
  if (cached && Date.now() < cached.expiresAt) return Promise.resolve(cached.catalog);
  inflight ??= refresh().finally(() => {
    inflight = undefined;
  });
  return inflight;
}
