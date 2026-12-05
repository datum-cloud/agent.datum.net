import { serializeCatalogMarkdown } from '@/lib/service-catalog';
import { getServiceCatalog } from '@/lib/service-catalog.server';

/** Resource route: the Service Catalog as markdown at `/services.md`, for agents. */
export async function loader() {
  const catalog = await getServiceCatalog();
  return new Response(serializeCatalogMarkdown(catalog), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}
