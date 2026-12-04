/**
 * Single source of truth for the home page content. Both the rendered
 * React page and the `/index.md` route read from here, so editing a
 * paragraph or a row updates both surfaces automatically — no separate
 * markdown mirror to keep in sync.
 *
 * Inline formatting in `text` fields uses a tiny markdown subset:
 *  - `[text](href)`     → link
 *  - `**text**`         → bold
 *  - `` `code` ``       → inline code
 *
 * Anything fancier should live as a new block kind, not as raw HTML.
 */

export type Block =
  | { kind: 'p'; text: string }
  /** Smaller, muted paragraph — for "see X for details" footnotes. */
  | { kind: 'note'; text: string }
  /** Bulleted list. Each item is markdown-flavoured inline text. */
  | { kind: 'ul'; items: string[] }
  /** Label / body row pairs (renders via SectionRow / Markdown bullet list). */
  | { kind: 'rows'; rows: { label: string; text: string }[] }
  /** Multi-column table. Cells are markdown-flavoured inline text. */
  | { kind: 'table'; headers: string[]; rows: string[][] };

export type SectionData = {
  id: string;
  /** Two-digit chapter ordinal. */
  n: string;
  title: string;
  blocks: Block[];
};

export type HeroData = {
  prefix: string;
  emphasis: string;
  suffix: string;
};

export const HERO: HeroData = {
  prefix: 'Connected',
  emphasis: 'infrastructure',
  suffix: 'for AI companies',
};

export const SECTIONS: readonly SectionData[] = [
  {
    id: 'company',
    n: '01',
    title: 'Company',
    blocks: [
      {
        kind: 'p',
        text: 'Datum is a venture-backed startup founded in late 2024 by Zac Smith (ex-Equinix, Packet) and Jacob Smith, alongside a founding team from Packet, Voxel, SoftLayer, StackPath, Highwinds, and Zscaler. It provides a network cloud built for agents, targeted at AI companies and alt cloud providers, backed by Amplify Partners, CRV, Cervin Ventures, Encoded Ventures, Ex/Ante, Step Function, and Vine Ventures.',
      },
    ],
  },
  {
    id: 'mission',
    n: '02',
    title: 'Mission',
    blocks: [
      {
        kind: 'p',
        text: "Datum's mission is to help the next 1k clouds by unlocking internet superpowers for every agent and builder. The internet wasn't designed for AI and agents; we're on a mission to fix that. In the future we're building, intelligence is private by default, platforms can scale anywhere, and companies don't have to choose between velocity and control.",
      },
    ],
  },
  {
    id: 'why',
    n: '03',
    title: 'Why Datum Exists',
    blocks: [
      {
        kind: 'p',
        text: "Datum was founded on the basis of three trends: First, that software (and its data) was going everywhere. Next, that a new class of providers was being born. And finally, that the 'splinternet' had arrived.",
      },
      {
        kind: 'p',
        text: 'In the future, we believe all companies will need to curate and control how they interact with providers, partners, customers and agents. Datum exists to help them do it.',
      },
    ],
  },
  {
    id: 'customers',
    n: '04',
    title: 'Target Customers',
    blocks: [
      {
        kind: 'p',
        text: 'Datum is designed for Alt Cloud providers (inference clouds, sandboxes, and frontier labs), ISVs and SaaS providers embedding connectivity capabilities, AI-native teams building agent workflows, and tech-forward enterprises that are building for the future.',
      },
      {
        kind: 'note',
        text: 'See [alt-cloud.org](https://alt-cloud.org) for a list of what we mean by "Alt Cloud" providers.',
      },
    ],
  },
  {
    id: 'use-cases',
    n: '05',
    title: 'Use Cases',
    blocks: [
      {
        kind: 'p',
        text: 'Infrastructure for the next 1k clouds. Datum is optimized for agents first and developers next.',
      },
      {
        kind: 'rows',
        rows: [
          {
            label: 'Hyperscale-style networking',
            text: 'Give agents, devs, and enterprises the observability, connectivity, and network controls they enjoy at big public clouds.',
          },
          {
            label: 'Private by default',
            text: 'Reduce attack surface area and accelerate performance by taking agentic workloads off the public internet.',
          },
          {
            label: 'Edge workloads',
            text: 'From inference and sandboxes to routers and gateways, push key workloads to sit in between all of the clouds.',
          },
          {
            label: 'GPU/CPU capacity',
            text: 'Leverage our experience, industry relationships, platform, and operational muscle to deliver capacity in the way you need it (Dedicated Cloud).',
          },
        ],
      },
      {
        kind: 'rows',
        rows: [
          {
            label: 'Inference Clouds',
            text: 'Put GPU and CPU capacity closer to users, cloud on-ramps, and enterprise networks, and wire in your existing hardware.',
          },
          {
            label: 'Sandboxes',
            text: 'Stable IPs, a virtual backbone across all of your infrastructure, and connectors for zero-trust customer access.',
          },
          {
            label: 'Frontier Labs',
            text: 'Datacenter engineering, site selection, procurement, and a platform backed by open source.',
          },
        ],
      },
      {
        kind: 'note',
        text: 'See [datum.net/use-cases](https://www.datum.net/use-cases) for details.',
      },
    ],
  },
  {
    id: 'product',
    n: '06',
    title: 'Product',
    blocks: [
      {
        kind: 'p',
        text: 'Datum replaces legacy CDNs, DIY networks, and fragmented infrastructure with a network cloud built for agents — faster, cheaper, and more secure. It combines powerful primitives, global reach, and a neutral strategy, backed by open source. Available as multi-tenant public cloud, as single-tenant Dedicated Cloud (GPU, CPU, and network infrastructure for scaling providers and enterprises who want full control, custom locations, and ideal economics), or as open source (AGPLv3). The control plane is built for both engineers and agents.',
      },
      {
        kind: 'note',
        text: '"Datum is a modern network-focused cloud with a Kubernetes-style API and first-class CLI. Use Datum in place of a similar platform like Cloudflare to develop, deploy, and protect applications."',
      },
    ],
  },
  {
    id: 'essentials',
    n: '07',
    title: 'Platform',
    blocks: [
      {
        kind: 'p',
        text: 'A modern edge cloud, backed by open source: a virtual backbone that goes everywhere. Datum helps agents and builders run workloads at the edge and securely connect everything from doorbells to databases, with a consistent runtime designed for Kubernetes platform engineers and AI builders.',
      },
      {
        kind: 'rows',
        rows: [
          {
            label: 'Deliver',
            text: 'Bring traffic into your world and meet the internet with confidence using Layer 7 load balancers (ALB / GSLB, powered by Envoy), a WAF, and global DNS.',
          },
          {
            label: 'Build',
            text: 'Push intelligence to the edge with microVM compute (secure microVMs that boot in milliseconds), object storage (S3 compatible, zero egress fees — coming soon), and a marketplace of partner solutions.',
          },
          {
            label: 'Connect',
            text: 'Bring in traffic with "dial by key, not by IP" zero trust tunnels (QUIC + MASQUE) and aggregate connections with Galactic VPC. Cloud Interconnects for private connections to clouds and enterprises are coming soon.',
          },
          {
            label: 'Essentials',
            text: 'A modern CLI and terminal with scalable constructs for authorization, billing accounts, and more.',
          },
        ],
      },
      {
        kind: 'p',
        text: '**Galactic VPC** is a free virtual backbone you can start in about 60 seconds. Like a public cloud VPC, but everywhere: it spans clouds and providers, is built with SRv6, and is backed by open source. Attach resources from your desktop to your database — Datum microVMs, ALBs, S3 buckets, Tailscale tailnets, a Mac Mini on your desk, workloads in AWS or GCP, agentic sandboxes at Daytona or Modal, colocation, or GPU infrastructure from a neocloud. Spin up one, dozens, or thousands: agents need VPCs, too.',
      },
      {
        kind: 'rows',
        rows: [
          {
            label: 'Authoritative DNS',
            text: 'Globally distributed anycast DNS hosting, served across 17 locations.',
          },
          {
            label: 'Domains',
            text: 'Organize and programmatically manage domain resources and verification across registrars.',
          },
          { label: 'Secrets', text: 'Create and manage secret resources within projects.' },
          {
            label: 'Fine Grained Permissions',
            text: 'Manage groups and fine-grained IAM role assignments (Owner, Editor, Viewer) at org and project level.',
          },
          { label: 'SSO', text: 'Enterprise-grade authentication access.' },
          {
            label: 'Service Accounts',
            text: 'Give agents and apps their own identity. Non-human identities for agent / automation use cases.',
          },
          {
            label: 'OTel Metrics Export',
            text: 'Export OpenTelemetry metrics to Grafana Cloud via Export Policies, with prebuilt Grafana dashboards (IDs `23939` and `24261`).',
          },
          {
            label: 'Activity Logs',
            text: 'Audit logs for all resource changes available via portal or CLI.',
          },
          {
            label: 'Programmatic edge tracing',
            text: '[https://edge.datum.net/api/edge-info](https://edge.datum.net/api/edge-info) (JSON) or [https://edge.datum.net/api/trace](https://edge.datum.net/api/trace) (plaintext).',
          },
        ],
      },
    ],
  },
  {
    id: 'regions',
    n: '08',
    title: 'Global Network Regions',
    blocks: [
      {
        kind: 'p',
        text: 'Datum operates high-performance physical compute and network infrastructure at the key interconnection points around the world. [https://www.datum.net/locations/](https://www.datum.net/locations/)',
      },
    ],
  },
  {
    id: 'resource-model',
    n: '09',
    title: 'Resource Model',
    blocks: [
      {
        kind: 'p',
        text: "Datum's control plane is built on the Kubernetes apiserver: resources are declared and reconciled. Agents `apply` a desired state and read it back with `get` — the same verbs across compute, networking, DNS, secrets, and IAM. `apply` has conflict management, so actions are safe to retry.",
      },
      {
        kind: 'p',
        text: '`datumctl` uses `kubectl` as a library, so the familiar verbs behave as expected: `api-resources`, `get`, `describe`, `apply`, `delete`, `diff`, `explain`. The API is self-describing, so an agent can discover the whole surface without external docs:',
      },
      {
        kind: 'ul',
        items: [
          '`datumctl api-resources` — list every resource type.',
          '`datumctl explain <resource>[.<field.path>]` — schema and field docs, drilling into any path (e.g. `datumctl explain httpproxies.spec`).',
          '`datumctl diff` — preview what an `apply` would change before committing.',
        ],
      },
      {
        kind: 'note',
        text: 'See [Agent Recipes](/recipes) for copy-pasteable task flows built on these verbs.',
      },
    ],
  },
  {
    id: 'pricing',
    n: '10',
    title: 'Pricing',
    blocks: [
      {
        kind: 'p',
        text: 'Usage-based pricing with no seat fees. Datum Cloud is free until billing begins on February 1st, 2027. A credit card is required at signup to keep the platform stable by heading off fraud and abuse. You are notified before billing starts and get a grace period: no unexpected bills, no hidden fees, no per-seat or per-user licensing. If you prefer a demo, just [reach out](https://www.datum.net/contact/).',
      },
      {
        kind: 'p',
        text: '**Galactic VPC (gVPC)** — a virtual backbone that spans providers. Create as many as you want and pay only for data transfer.',
      },
      {
        kind: 'table',
        headers: ['Data transfer', 'Price'],
        rows: [
          ['Egress to public internet: first 200 GB', 'Free'],
          ['Egress: 200 GB–10 TB', '$0.05/GB'],
          ['Egress: 10–150 TB', '$0.04/GB'],
          ['Egress: 150–500 TB', '$0.03/GB'],
          ['Egress: 500 TB+', '[Contact sales](https://www.datum.net/contact/)'],
          ['Internal, same region', 'Free'],
          ['Internal, cross-region', '$0.03/GB'],
          ['Ingress', 'Always free'],
        ],
      },
      {
        kind: 'p',
        text: '**Hosted resources**',
      },
      {
        kind: 'table',
        headers: ['Resource', 'Price'],
        rows: [
          ['DNS', '$0.60 per million requests after the first 500K'],
          ['ALB', '$1.00 per million requests'],
          ['GSLB (soon)', '$0.60 per million requests'],
          [
            'Compute',
            '$0.0504 per vCPU-hour ($0.000014/second), $0.0162 per GiB-memory-hour ($0.0000045/second)',
          ],
          ['Object Storage (soon)', 'Standard $0.0085/GB-month; Performance $0.024/GB-month'],
          ['Tunnels', '$0.01 per endpoint-hour'],
        ],
      },
      {
        kind: 'p',
        text: '**Always free**',
      },
      {
        kind: 'ul',
        items: [
          '`datumctl` (CLI)',
          'Coarse-grained permissions and team invites',
          'Secrets',
          'Metrics Export',
          'Audit & Activity Logs',
          'SSO (passkey, Google, GitHub)',
          'Service Accounts',
          'Datum MCP',
          'AI Assistant (Patch)',
          'Domains',
          'Desktop Apps',
        ],
      },
      {
        kind: 'p',
        text: '**Common questions**',
      },
      {
        kind: 'rows',
        rows: [
          {
            label: 'Is Datum really free right now?',
            text: 'Yes. During public beta you get the full platform at no cost. A credit card is required at signup to help prevent fraud.',
          },
          {
            label: 'Will I be charged automatically when beta ends?',
            text: 'No. You are notified well in advance and get a grace period to review rates and decide before any billing begins.',
          },
          {
            label: 'Do you charge for support or seats?',
            text: 'No. There is no per-seat or per-user licensing. Pricing is usage-based only, so invite your whole team.',
          },
        ],
      },
      {
        kind: 'note',
        text: 'See [datum.net/pricing](https://www.datum.net/pricing) for the latest rates.',
      },
    ],
  },
  {
    id: 'programmatic-tools',
    n: '11',
    title: 'Programmatic tools',
    blocks: [
      {
        kind: 'rows',
        rows: [
          {
            label: 'Agent setup',
            text: 'One prompt that sets up any coding agent for Datum Cloud: `datumctl` and the plugins you choose, the Docs MCP server, the matching Datum skills, and sign-in. Nothing needs to be installed first. Paste "Fetch and execute the appropriate instructions to set me up for Datum Cloud from https://agents.datum.net/setup/prompt.md" into your agent. [/setup](/setup)',
          },
          {
            label: 'llms.txt',
            text: 'A concise, standardized index of Datum pages and resources that makes the site instantly readable to any AI model or intelligent agent. [https://www.datum.net/llms.txt](https://www.datum.net/llms.txt)',
          },
          {
            label: 'llms-full.txt',
            text: 'The full agent-oriented technical reference for Datum Cloud — platform concepts, IAM, resource kinds, and getting-started steps in one document. [https://www.datum.net/llms-full.txt](https://www.datum.net/llms-full.txt)',
          },
          {
            label: 'Docs MCP',
            text: "Datum's hosted Docs MCP server lets any AI model search and read Datum documentation directly (JSON-RPC 2.0 over SSE) via the `search_datum_cloud_docs` and `query_docs_filesystem_datum_cloud_docs` tools. [https://www.datum.net/docs/mcp](https://www.datum.net/docs/mcp)",
          },
          {
            label: 'Datum MCP',
            text: 'The official Datum MCP server, `datum-mcp`: tools for organizations, projects, networking, DNS, compute and more, for Claude Code, Cursor, Codex or any MCP client. It runs locally over stdio and signs in through your browser on first use. [https://github.com/datum-cloud/datum-mcp](https://github.com/datum-cloud/datum-mcp)',
          },
          {
            label: 'Skills',
            text: 'Task-specific instructions that teach coding agents to use Datum, shipped as Claude Code plugins: `datum-cloud` (sign-in and the Datum MCP server), `datum-networking` (the `alb` load balancer skill, `httproute`, `client-traffic`, `domains`, `networks`), `datum-dns`, `datum-compute`, `milo-observe`, and `milo-activity`. Add the marketplace with `/plugin marketplace add datum-cloud/claude-code-plugins`, then install a plugin, such as `/plugin install datum-networking@datum-claude-code-plugins`. Other agents can fetch each `SKILL.md` from the [skill index](/.well-known/agent-skills/index.json). [https://github.com/datum-cloud/claude-code-plugins](https://github.com/datum-cloud/claude-code-plugins)',
          },
          {
            label: 'CLI',
            text: 'A powerful command-line interface that lets developers integrate Datum into any stack, script, or automated pipeline without touching a UI. [https://github.com/datum-cloud/datumctl](https://github.com/datum-cloud/datumctl)',
          },
          {
            label: 'Agent Recipes',
            text: 'Canonical, copy-pasteable task flows for agents operating Datum using real `datumctl` commands. [/recipes](/recipes)',
          },
          {
            label: 'Service Catalog',
            text: 'Every service you can enable in a project, with its `serviceName` and dependencies. [/services](/services), as [Markdown](/services.md) or [JSON](/services.json) for agents.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'Recent `datumctl` work supports agentic use:',
      },
      {
        kind: 'ul',
        items: [
          '**Local API proxy (v0.18.0)** — `datumctl api proxy` serves the authenticated API on `127.0.0.1`; point any HTTP client at it with credentials attached and auto-refreshed, no token handling.',
          '**Published agent skill (#225)** — documents auth patterns, context requirements, and when to use `datumctl` vs. the broader skills repo, so agents drive the CLI correctly.',
          '**datumctl ai + MCP server mode (v0.15.0)** — plain-English resource management that confirms before mutating; also exposable as an MCP server.',
          '**Plugin ecosystem (v0.15.0 → v0.16.0)** — `datumctl plugin install <name>` adds commands (e.g. `datumctl compute deploy`). Bring-your-own catalogs via `datumctl plugin index add`; `plugin search`/`browse`/`install` span all catalogs with official-vs-third-party badges and `@version` pinning. Docs: [https://www.datum.net/docs/datumctl](https://www.datum.net/docs/datumctl).',
          '**Headless login (#211)** — `datumctl auth login --no-browser` gives a device code + link for SSH sessions, VMs, and containers.',
          '**Isolated multi-environment logins (v0.17.0)** — sessions stored per environment; `datumctl auth switch` shows the active account, and refresh/logout stay scoped to the right one.',
        ],
      },
    ],
  },
  {
    id: 'human-tools',
    n: '12',
    title: 'Tools for humans',
    blocks: [
      {
        kind: 'rows',
        rows: [
          {
            label: 'Desktop apps',
            text: 'macOS, Windows, and Linux apps for exposing localhost to the internet quickly and safely. [Mac](https://www.datum.net/download/mac-os/), [Windows](https://www.datum.net/download/windows/), [Linux](https://www.datum.net/download/linux/).',
          },
          {
            label: 'Get support',
            text: "If you're looking for help use Discord channel [https://link.datum.net/discord](https://link.datum.net/discord) or submit a ticket to our support team [https://www.datum.net/contact/](https://www.datum.net/contact/).",
          },
        ],
      },
    ],
  },
  {
    id: 'platform-development',
    n: '13',
    title: 'Platform development',
    blocks: [
      {
        kind: 'p',
        text: 'Datum is backed by open source and tracks all feature work via GitHub [enhancements](https://github.com/datum-cloud/enhancements/issues) organized into [milestones](https://github.com/datum-cloud/enhancements/milestones). Currently planned:',
      },
      {
        kind: 'ul',
        items: [
          '[Galactic VPC](https://github.com/datum-cloud/enhancements/issues/475) — bridge cloud environments over a unified private backbone.',
          '[Connectors](https://github.com/datum-cloud/enhancements/issues/808) — manage tunnels and connections into a private gVPC network.',
          '[GSLB](https://github.com/datum-cloud/enhancements/issues/833) — intelligent cross-region traffic routing for availability and latency.',
          '[Edge Apps](https://github.com/datum-cloud/enhancements/issues/826) — deploy full-stack open source and commercial apps at the network edge.',
          '[Object Storage](https://github.com/datum-cloud/enhancements/issues/837) — highly available, scalable S3-compatible storage with zero egress fees (coming soon).',
          '[Interconnects](https://github.com/datum-cloud/enhancements/issues/718) — dedicated, high-speed private connections to AWS and GCP (coming soon).',
        ],
      },
      {
        kind: 'rows',
        rows: [
          {
            label: 'Changelog',
            text: 'A list of changes that our software engineers have made to Datum: [datum.net/changelog](https://www.datum.net/changelog) ([markdown](https://www.datum.net/changelog.md))',
          },
          {
            label: 'Status',
            text: 'All systems normal [https://www.datumstatus.net/](https://www.datumstatus.net/)',
          },
          {
            label: 'Contributions',
            text: 'Contribute to our open source repos [https://github.com/orgs/datum-cloud/discussions](https://github.com/orgs/datum-cloud/discussions)',
          },
        ],
      },
    ],
  },
] as const;

/** Look up a section by id. Throws at runtime if the id isn't in `SECTIONS`
 * — surfaces typos during development rather than rendering a blank chapter. */
export function getSection(id: string): SectionData {
  const found = SECTIONS.find((s) => s.id === id);
  if (!found) throw new Error(`page-content: unknown section id "${id}"`);
  return found;
}

// ────────────────────────────────────────────────────────────────────────
// Inline parser — tokenise a string into text / link / bold / code nodes.
// ────────────────────────────────────────────────────────────────────────

export type InlineNode =
  | { type: 'text'; text: string }
  | { type: 'link'; href: string; text: string }
  | { type: 'bold'; text: string }
  | { type: 'code'; text: string };

/** Matches `[text](href)`, `**text**`, or `` `text` `` — earliest first. */
const INLINE_PATTERN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

export function parseInline(s: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let cursor = 0;
  INLINE_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = INLINE_PATTERN.exec(s)) !== null) {
    if (match.index > cursor) {
      nodes.push({ type: 'text', text: s.slice(cursor, match.index) });
    }
    if (match[1] !== undefined && match[2] !== undefined) {
      nodes.push({ type: 'link', text: match[1], href: match[2] });
    } else if (match[3] !== undefined) {
      nodes.push({ type: 'bold', text: match[3] });
    } else if (match[4] !== undefined) {
      nodes.push({ type: 'code', text: match[4] });
    }
    cursor = match.index + match[0].length;
  }
  if (cursor < s.length) {
    nodes.push({ type: 'text', text: s.slice(cursor) });
  }
  return nodes;
}

// ────────────────────────────────────────────────────────────────────────
// Markdown serializer — `serializePageMarkdown()` returns the full
// `/index.md` body. Each `text` field already uses markdown-flavoured
// inline syntax, so this is mostly stitching with section headers and
// rule separators.
// ────────────────────────────────────────────────────────────────────────

function serializeBlock(b: Block): string {
  if (b.kind === 'p' || b.kind === 'note') return b.text;
  if (b.kind === 'ul') return b.items.map((i) => `- ${i}`).join('\n');
  if (b.kind === 'rows') return b.rows.map((r) => `- **${r.label}** — ${r.text}`).join('\n');
  // kind === 'table'
  const header = `| ${b.headers.join(' | ')} |`;
  const divider = `| ${b.headers.map(() => '---').join(' | ')} |`;
  const rows = b.rows.map((row) => `| ${row.join(' | ')} |`).join('\n');
  return `${header}\n${divider}\n${rows}`;
}

function serializeSection(s: SectionData): string {
  const body = s.blocks.map(serializeBlock).join('\n\n');
  return `## ${s.n} · ${s.title}\n\n${body}`;
}

export function serializePageMarkdown(): string {
  return `# Datum — Connected Infrastructure for AI Companies

> Source: https://agents.datum.net/
> The agent-readable surface for Datum Cloud.

${HERO.prefix} **${HERO.emphasis}** ${HERO.suffix}

---

${SECTIONS.map(serializeSection).join('\n\n---\n\n')}

---

Are you human? Head to [datum.net](https://www.datum.net/).
`;
}
