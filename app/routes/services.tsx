import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageContainer } from '@/components/layout/PageContainer';
import { buildMeta } from '@/lib/seo';
import { getServiceCatalog } from '@/lib/service-catalog.server';
import type { MetaFunction } from 'react-router';
import { useLoaderData } from 'react-router';

export const meta: MetaFunction = ({ matches }) => {
  const parentMeta = matches.flatMap((match) => match.meta ?? []);
  return [
    ...parentMeta,
    ...buildMeta({
      title: 'Datum — Service Catalog',
      description:
        'Every Datum service an agent can enable in a project, with its service name and dependencies. Also available as markdown and JSON.',
      path: '/services',
    }),
  ];
};

export async function loader() {
  return getServiceCatalog();
}

export default function Services() {
  const { services } = useLoaderData<typeof loader>();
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
          <h1 className="mt-6 text-[32px] leading-[38px] font-semibold">Datum — Service Catalog</h1>
          <p className="text-foreground/70 mt-4 max-w-[var(--section-content-max)] text-[16px] leading-[24px]">
            The services you can turn on in a Datum Cloud project. The{' '}
            <code className="font-mono text-[0.875em]">serviceName</code> is the key billing and the
            portal use. Machine-readable: <a href="/services.md">/services.md</a> and{' '}
            <a href="/services.json">/services.json</a>.
          </p>
        </PageContainer>
        <PageContainer>
          <ul className="border-foreground dark:border-border flex flex-col border-t">
            {services.map((svc) => (
              <li
                key={svc.id}
                id={svc.id}
                className="border-border flex flex-col gap-2 border-b py-6 lg:flex-row lg:gap-10">
                <div className="lg:w-[var(--section-number-col)] lg:shrink-0">
                  <h2 className="text-[18px] leading-[26px] font-semibold">{svc.name}</h2>
                  <code className="text-foreground/70 font-mono text-[0.8125em]">
                    {svc.serviceName}
                  </code>
                </div>
                <div className="text-[16px] leading-[24px] lg:flex-1">
                  <p>{svc.description}</p>
                  {svc.dependencies.length > 0 && (
                    <p className="text-foreground/70 mt-2 text-[14px]">
                      Also enabled with it: {svc.dependencies.join(', ')}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </PageContainer>
      </main>
      <Footer />
    </>
  );
}
