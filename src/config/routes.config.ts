export const ROUTES = {
  HOME: "/",
  CATALOG: "/catalogo",
  PRODUCT_DETAIL: "/producto/:slug",
  COLLECTIONS: "/colecciones",
  COLLECTION_DETAIL: "/colecciones/:slug",
  WISHLIST: "/favoritos",
  CART: "/carrito",
  CHECKOUT: "/checkout",
  ABOUT: "/nosotros",
  CONTACT: "/contacto",
  POLICIES: "/politicas",
} as const;

export function getProductRoute(slug: string): string {
  return `/producto/${encodeURIComponent(slug)}`;
}

export function getCollectionRoute(slug: string): string {
  return `/colecciones/${encodeURIComponent(slug)}`;
}

export function getCategoryRoute(slug: string): string {
  const params = new URLSearchParams({
    categoria: slug,
  });

  return `${ROUTES.CATALOG}?${params.toString()}`;
}

export function getSearchRoute(query: string): string {
  const params = new URLSearchParams({
    q: query.trim(),
  });

  return `${ROUTES.CATALOG}?${params.toString()}`;
}
