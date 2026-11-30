import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageContainer } from '@/components/layout/PageContainer';
import { Section } from '@/components/layout/Section';
import { SectionBody } from '@/components/layout/SectionBody';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { buildMeta } from '@/lib/seo';
import type { MetaFunction } from 'react-router';

export const meta: MetaFunction = ({ matches }) => {
  const parentMeta = matches.flatMap((match) => match.meta ?? []);
  return [
    ...parentMeta,
    ...buildMeta({
      title: 'Datum — Agent Recipes',
      description:
        'Canonical, copy-pasteable task flows for agents operating Datum using real datumctl commands.',
      path: '/recipes',
    }),
  ];
};

export default function AgentRecipes() {
  return (
    <>
      <Header />
      <main id="main" className="bg-background text-foreground min-h-dvh">
        <PageContainer className="py-16">
          <a href="/" className="md-trigger">
            <span aria-hidden="true" className="md-trigger__arrow">
              ←
            </span>
            <span>Back to agents.datum.net</span>
          </a>
          <h1 className="mt-6 text-[32px] leading-[38px] font-semibold">Datum — Agent Recipes</h1>
          <p className="text-foreground/70 mt-4 max-w-[var(--section-content-max)] text-[16px] leading-[24px]">
            Canonical, copy-pasteable task flows for agents operating Datum using real{' '}
            <code className="font-mono text-[0.875em]">datumctl</code> commands. Where a recipe
            needs a resource manifest, it discovers the schema first with{' '}
            <code className="font-mono text-[0.875em]">explain</code> rather than assuming field
            names — treat inline YAML as illustrative and confirm fields at runtime.
          </p>
        </PageContainer>

        <PageContainer>
          <Section id="recipe-1" n="01" title="Authenticated Endpoint">
            <div className="flex flex-col gap-4">
              <SectionBody>
                <p>
                  An agent should not handle raw tokens. Sign in once, then run a local proxy that
                  carries the session.
                </p>
              </SectionBody>
              <CodeBlock>{`# Headless / container / SSH: device-code login (opens no browser)
datumctl auth login --no-browser
# → prints a short code + link; approve it on any device.

# Start a local authenticated gateway. With no --port it picks a free port
# and prints the bare URL as the first stdout line — read that as readiness.
URL=$(datumctl api proxy --quiet | head -n1)

# Anything that speaks HTTP now reaches the platform with no token wiring:
curl "$URL/apis/resourcemanager.miloapis.com/v1alpha1/organizations"`}</CodeBlock>
              <SectionBody>
                <ul className="flex flex-col gap-2">
                  <li>
                    Scope to a single control plane with{' '}
                    <code className="font-mono text-[0.875em]">--project &lt;p&gt;</code> or{' '}
                    <code className="font-mono text-[0.875em]">--organization &lt;o&gt;</code>; URLs
                    then drop the long control-plane prefix.
                  </li>
                  <li>
                    Watches and server-sent events stream through unbuffered — long-lived watch
                    clients work as if talking to the real API.
                  </li>
                  <li>
                    Session and scope are pinned when the proxy starts. Running{' '}
                    <code className="font-mono text-[0.875em]">datumctl auth switch</code> or{' '}
                    <code className="font-mono text-[0.875em]">ctx use</code> afterward does not
                    repoint a running proxy — restart it.
                  </li>
                  <li>
                    For fully autonomous agents, issue a Service Account credential (via IAM)
                    instead of an interactive login. Confirm the exact issuance command against{' '}
                    <code className="font-mono text-[0.875em]">datumctl explain</code> / the IAM
                    docs before shipping this step.
                  </li>
                </ul>
              </SectionBody>
            </div>
          </Section>

          <Section id="recipe-2" n="02" title="API Discovery">
            <div className="flex flex-col gap-4">
              <SectionBody>
                <p>
                  The API is self-describing. An agent can map the whole surface without external
                  docs.
                </p>
              </SectionBody>
              <CodeBlock>{`# 1. List every resource type available to you.
datumctl api-resources

# 2. Read the schema and field docs for one, drilling into any path.
datumctl explain httpproxies.spec
datumctl explain httpproxies.spec.hostnames

# 3. Preview a change before making it.
datumctl diff -f desired-state.yaml`}</CodeBlock>
              <SectionBody>
                <p>
                  Use this loop whenever you&apos;re unsure of a field:{' '}
                  <code className="font-mono text-[0.875em]">api-resources</code> →{' '}
                  <code className="font-mono text-[0.875em]">
                    explain &lt;kind&gt;[.&lt;path&gt;]
                  </code>{' '}
                  → build the manifest → <code className="font-mono text-[0.875em]">diff</code> →{' '}
                  <code className="font-mono text-[0.875em]">apply</code>.
                </p>
              </SectionBody>
            </div>
          </Section>

          <Section id="recipe-3" n="03" title="Deploy Compute">
            <div className="flex flex-col gap-4">
              <SectionBody>
                <p>
                  Two paths. The plugin path is fastest; the declarative path is what an agent
                  should prefer for idempotency and review.
                </p>
                <p className="font-semibold">Fast path (plugin command):</p>
              </SectionBody>
              <CodeBlock>{`datumctl plugin install compute

datumctl compute deploy hello-agent \\
  --image=docker.io/traefik/whoami:v1.10.3 \\
  --location=us-central-1 \\
  --http-port=80 \\
  --runtime-class=general-purpose \\
  --yes

# The last line deploy prints is the public URL. The first request can take a
# few minutes while the certificate and DNS settle.
curl -sS https://<url-from-deploy>/`}</CodeBlock>
              <SectionBody>
                <ul className="flex flex-col gap-2">
                  <li>
                    Keep{' '}
                    <code className="font-mono text-[0.875em]">
                      --runtime-class=general-purpose
                    </code>{' '}
                    for a normal container image. Without it the workload gets the platform default,{' '}
                    <code className="font-mono text-[0.875em]">unikernel</code>, which only boots
                    images built with{' '}
                    <code className="font-mono text-[0.875em]">datumctl compute build</code>. A
                    workload keeps its runtime class; to change it, deploy under a new name.
                  </li>
                  <li>
                    <code className="font-mono text-[0.875em]">--image</code> must be fully
                    qualified, and <code className="font-mono text-[0.875em]">--http-port</code> is
                    the port the container listens on. Without it the workload gets no URL.
                  </li>
                  <li>
                    <code className="font-mono text-[0.875em]">--yes</code> skips the prompts an
                    agent cannot answer. Without any flags,{' '}
                    <code className="font-mono text-[0.875em]">deploy</code> starts an interactive
                    prompt.
                  </li>
                </ul>
              </SectionBody>
              <SectionBody>
                <p className="font-semibold">Declarative path (recommended for agents):</p>
              </SectionBody>
              <CodeBlock>{`# 1. Read the schema for any field you want to change.
datumctl explain workloads.spec.template.spec

# 2. Keep the workload under review as a manifest.
datumctl get workload hello-agent -o yaml > workload.yaml

# 3. Edit workload.yaml, then preview, apply (retry-safe), and verify.
datumctl diff -f workload.yaml
datumctl apply -f workload.yaml
datumctl get workload hello-agent`}</CodeBlock>
              <SectionBody>
                <p className="text-foreground/60 text-[14px] leading-[21px]">
                  Datum is free until billing begins February 1st, 2027, then usage-based. A credit
                  card is required at signup.
                </p>
              </SectionBody>
            </div>
          </Section>

          <Section id="recipe-4" n="04" title="Migrate from Vercel">
            <div className="flex flex-col gap-4">
              <SectionBody>
                <p>
                  Move a Node server-rendered app from Vercel to a Compute workload on the{' '}
                  <code className="font-mono text-[0.875em]">unikernel</code> runtime class: package
                  the app, move environment variables into a Secret, deploy, cut over the domain,
                  and roll back. Steps are marked verified or untested.
                </p>
                <p>
                  <a href="/recipes/migrate-from-vercel" className="underline">
                    Read the full recipe
                  </a>{' '}
                  ·{' '}
                  <a href="/recipes/migrate-from-vercel.md" className="underline">
                    Markdown
                  </a>
                </p>
              </SectionBody>
            </div>
          </Section>

          <Section id="conventions" n="05" title="Conventions for agents">
            <SectionBody>
              <ul className="flex flex-col gap-2">
                <li>
                  Prefer <code className="font-mono text-[0.875em]">apply</code> over imperative
                  create/edit — it&apos;s declarative and conflict-managed, so retries converge
                  instead of erroring.
                </li>
                <li>
                  Always <code className="font-mono text-[0.875em]">diff</code> before{' '}
                  <code className="font-mono text-[0.875em]">apply</code> on anything that mutates
                  state.
                </li>
                <li>
                  Don&apos;t hardcode API field names — resolve them with{' '}
                  <code className="font-mono text-[0.875em]">explain</code>; the schema is the
                  source of truth.
                </li>
                <li>
                  One proxy per session/scope — restart the proxy after switching accounts or
                  control planes.
                </li>
                <li>
                  Datum is free until February 1st, 2027, then usage-based; a credit card is
                  required at signup. Prefer the{' '}
                  <a href="/llms.txt" className="underline">
                    llms.txt
                  </a>{' '}
                  Pricing section over scraping the HTML page.
                </li>
              </ul>
            </SectionBody>
          </Section>
        </PageContainer>
      </main>
      <Footer />
    </>
  );
}
