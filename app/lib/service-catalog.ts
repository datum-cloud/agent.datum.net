// Service Catalog for agents: the Datum services an agent can use, read from the
// platform's `services.miloapis.com` Service resources (the source of truth behind the
// staff portal's Service Catalog). Pure functions only, so node --test can load this file.

/** The slice of a Service resource this site reads. */
export interface ApiService {
  metadata?: { name?: string };
  spec?: {
    displayName?: string;
    serviceName?: string;
    description?: string;
    phase?: string;
    enablementPolicy?: { mode?: string };
    dependencies?: { serviceRef?: { name?: string } }[];
  };
}

export interface CatalogService {
  /** Service.metadata.name, e.g. "compute". */
  id: string;
  name: string;
  /** The join key used by billing and the portal, e.g. "compute.datumapis.com". */
  serviceName: string;
  description: string;
  /** Display names of the services enabled together with this one. */
  dependencies: string[];
}

export interface ServiceCatalog {
  services: CatalogService[];
  source: 'api' | 'snapshot';
  /** ISO timestamp of when the data was read (or the snapshot was taken). */
  updatedAt: string;
}

// Only services anyone can turn on are published here. Services gated by the provider
// (private beta, e.g. Bare Metal, Colocation, Connect) are not announced publicly yet;
// widen this list only once the product team agrees to publish them.
const PUBLIC_PHASE = 'Published';
const PUBLIC_ENABLEMENT_MODES: readonly string[] = ['SelfService'];

function clean(text: string | undefined): string {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}

/** Turn API Service resources into the public catalog; drops unpublished and gated ones. */
export function buildCatalog(items: readonly ApiService[]): CatalogService[] {
  // Decide what is public first, so a dependency can only name a public service.
  const publicItems = items.filter(isPublic);
  const nameById = new Map<string, string>();
  for (const item of publicItems) {
    const id = item.metadata?.name;
    if (id) nameById.set(id, clean(item.spec?.displayName) || id);
  }

  const services = publicItems.map((item): CatalogService => {
    const id = item.metadata?.name ?? '';
    const spec = item.spec;
    return {
      id,
      name: clean(spec?.displayName) || id,
      serviceName: spec?.serviceName ?? '',
      description: clean(spec?.description),
      // A reference to a gated, unpublished or unknown service is left out, never shown raw.
      dependencies: (spec?.dependencies ?? [])
        .map((dep) => dep.serviceRef?.name)
        .flatMap((ref) => (ref && nameById.has(ref) ? [nameById.get(ref) as string] : [])),
    };
  });
  return services.sort((a, b) => a.name.localeCompare(b.name));
}

function isPublic(item: ApiService): boolean {
  const spec = item.spec;
  if (!item.metadata?.name || !spec?.serviceName) return false;
  if (spec.phase !== PUBLIC_PHASE) return false;
  return PUBLIC_ENABLEMENT_MODES.includes(spec.enablementPolicy?.mode ?? 'SelfService');
}

/** Markdown for agents: one section per service, with the key to enable it. */
export function serializeCatalogMarkdown(catalog: ServiceCatalog): string {
  const lines: string[] = [
    '# Datum Service Catalog',
    '',
    'The services you can turn on in a Datum Cloud project. Each service has a `serviceName`, the same key billing and the portal use. Source: the Datum platform API (`services.miloapis.com`).',
    '',
  ];
  for (const svc of catalog.services) {
    lines.push(`## ${svc.name}`, '', `- Service name: \`${svc.serviceName}\``);
    if (svc.description) lines.push(`- ${svc.description}`);
    if (svc.dependencies.length > 0) {
      lines.push(`- Also enabled with it: ${svc.dependencies.join(', ')}`);
    }
    lines.push('');
  }
  lines.push(
    '---',
    '',
    `Updated: ${catalog.updatedAt}. Pricing: <https://www.datum.net/pricing>. Platform API: <https://api.datum.net>. Back to <https://agents.datum.net/>.`,
    ''
  );
  return lines.join('\n');
}
