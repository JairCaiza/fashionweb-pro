import { lazy } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import { ROUTES } from "../config/routes.config";

/* =========================================
   CARGA DIFERIDA DE PÁGINAS
========================================= */

const HomePage = lazy(() => import("../pages/HomePage"));

const CatalogPage = lazy(() => import("../features/catalog/pages/CatalogPage"));

const ProductDetailPage = lazy(
  () => import("../features/product/pages/ProductDetailPage"),
);

const WishlistPage = lazy(
  () => import("../features/wishlist/pages/WishlistPage"),
);
const CartPage = lazy(() => import("../features/cart/pages/CartPage"));
const CheckoutPage = lazy(
  () => import("../features/checkout/pages/CheckoutPage"),
);
const CollectionsPage = lazy(
  () => import("../features/collections/pages/CollectionsPage"),
);
const CollectionDetailPage = lazy(
  () => import("../features/collections/pages/CollectionDetailPage"),
);
const AboutPage = lazy(() => import("../features/about/pages/AboutPage"));
const ContactPage = lazy(() => import("../features/contact/pages/ContactPage"));
const PoliciesPage = lazy(
  () => import("../features/policies/pages/PoliciesPage"),
);

const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

/* =========================================
   ROUTER PRINCIPAL
========================================= */

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Inicio */}

          <Route path={ROUTES.HOME} element={<HomePage />} />

          {/* Catálogo profesional */}

          <Route path={ROUTES.CATALOG} element={<CatalogPage />} />

          {/* Detalle de producto */}

          <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />

          {/* Colecciones */}

          <Route path={ROUTES.COLLECTIONS} element={<CollectionsPage />} />

          {/* Detalle de colección */}

          <Route
            path={ROUTES.COLLECTION_DETAIL}
            element={<CollectionDetailPage />}
          />

          {/* Favoritos */}

          <Route path={ROUTES.WISHLIST} element={<WishlistPage />} />

          {/* Carrito */}

          {/* Carrito de compras */}

          <Route path={ROUTES.CART} element={<CartPage />} />

          {/* Checkout */}

          <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />

          {/* Nosotros */}

          {/* =========================================
    MÓDULO NOSOTROS
========================================= */}

          <Route path={ROUTES.ABOUT} element={<AboutPage />} />

          {/* Contacto */}

          {/* =========================================
    MÓDULO CONTACTO
========================================= */}

          <Route path={ROUTES.CONTACT} element={<ContactPage />} />

          {/* Políticas */}

          <Route path={ROUTES.POLICIES} element={<PoliciesPage />} />

          {/* Error 404 */}

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
