import { getServiceCatalog } from '@/lib/service-catalog.server';

/** Resource route: the Service Catalog as JSON at `/services.json`, for agents. */
export async function loader() {
  const catalog = await getServiceCatalog();
  return Response.json(catalog, {
    headers: {
      'Cache-Control': 'public, max-age=300, s-maxage=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
