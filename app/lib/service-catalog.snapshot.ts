// Fallback catalog, used when the platform API cannot be read (credentials missing, token
// exchange or API down). Taken from the Service Catalog on 2026-12-04, already filtered to
// public services. Refresh it when a service ships; the live API wins whenever it answers.
import type { CatalogService } from './service-catalog.ts';

export const SNAPSHOT_TAKEN_AT = '2026-12-04T00:00:00.000Z';

export const SNAPSHOT_SERVICES: readonly CatalogService[] = [
  {
    id: 'activity',
    name: 'Activity',
    serviceName: 'activity.miloapis.com',
    description:
      'Queryable history for a project: human-readable activity summaries of who changed what, audit logs, and Kubernetes events.',
    dependencies: [],
  },
  {
    id: 'assistant-miloapis-com',
    name: 'AI Assistant',
    serviceName: 'assistant.miloapis.com',
    description: 'Conversational AI assistance embedded in the Datum Cloud portal.',
    dependencies: [],
  },
  {
    id: 'billing-miloapis-com',
    name: 'Billing',
    serviceName: 'billing.miloapis.com',
    description:
      'Billing accounts, payment methods, project bindings, and usage metering for the Datum Cloud platform.',
    dependencies: [],
  },
  {
    id: 'compute',
    name: 'Compute',
    serviceName: 'compute.datumapis.com',
    description:
      'Low-latency virtual machine workloads with CPU and memory resources billed by consumption.',
    dependencies: ['Network Services'],
  },
  {
    id: 'dns-networking-miloapis-com',
    name: 'DNS',
    serviceName: 'dns.networking.miloapis.com',
    description: 'Managed authoritative DNS for Datum Cloud.',
    dependencies: [],
  },
  {
    id: 'ipam-miloapis-com',
    name: 'IP Address Management',
    serviceName: 'ipam.miloapis.com',
    description: 'Allocate and manage IP prefixes and individual IP addresses.',
    dependencies: [],
  },
  {
    id: 'networking-datumapis-com',
    name: 'Network Services',
    serviceName: 'networking.datumapis.com',
    description: 'Managed HTTP/HTTPS edge proxy, routing, and traffic protection.',
    dependencies: ['IP Address Management'],
  },
];
