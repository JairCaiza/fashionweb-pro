import { ROUTES, getCategoryRoute } from "./routes.config";

import { categories } from "./categories.config";

export interface NavigationItem {
  label: string;
  path: string;
  highlighted?: boolean;
}

export const mainNavigation: NavigationItem[] = [
  {
    label: "Inicio",
    path: ROUTES.HOME,
  },
  ...categories
    .filter((category) => category.featured)
    .map((category) => ({
      label: category.name,
      path: getCategoryRoute(category.slug),
      highlighted: category.slug === "moda-puruha",
    })),
  {
    label: "Colecciones",
    path: ROUTES.COLLECTIONS,
  },
  {
    label: "Todo el catálogo",
    path: ROUTES.CATALOG,
  },
];

export const companyNavigation: NavigationItem[] = [
  {
    label: "Nosotros",
    path: ROUTES.ABOUT,
  },
  {
    label: "Contacto",
    path: ROUTES.CONTACT,
  },
  {
    label: "Políticas comerciales",
    path: ROUTES.POLICIES,
  },
];
