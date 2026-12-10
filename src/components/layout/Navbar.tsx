import { useState } from "react";

import { Menu } from "lucide-react";

import Container from "../ui/Container";
import Logo from "../ui/Logo";

import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";
import HeaderActions from "./HeaderActions";
import NavigationLink from "./NavigationLink";

import CartDrawer from "../../features/cart/components/CartDrawer";

import { mainNavigation } from "../../config/navigation.config";

/* =========================================
   NAVBAR PRINCIPAL
========================================= */

export default function Navbar() {
  /* =====================================
     ESTADOS LOCALES
  ===================================== */

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  /* =====================================
     CONTROL DEL MENÚ MÓVIL
  ===================================== */

  function openMobileMenu() {
    setIsCartDrawerOpen(false);
    setIsMobileMenuOpen(true);
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  /* =====================================
     CONTROL DEL CARRITO LATERAL
  ===================================== */

  function openCartDrawer() {
    setIsMobileMenuOpen(false);
    setIsCartDrawerOpen(true);
  }

  function closeCartDrawer() {
    setIsCartDrawerOpen(false);
  }

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-surface shadow-soft">
        {/* Encabezado principal */}

        <Container className="flex items-center justify-between gap-4 py-5 lg:gap-12 lg:py-6">
          {/* Menú móvil */}

          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Abrir menú de navegación"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="shrink-0 rounded-lg p-1.5 text-text transition-colors hover:bg-primary-light hover:text-primary lg:hidden"
          >
            <Menu size={26} aria-hidden="true" />
          </button>

          {/* Logotipo */}

          <Logo className="mx-auto lg:mx-0" />

          {/* Buscador escritorio */}

          <div className="hidden max-w-xl flex-1 lg:block">
            <SearchBar />
          </div>

          {/* Acciones de favoritos y carrito */}

          <HeaderActions onOpenCart={openCartDrawer} />
        </Container>

        {/* Buscador móvil */}

        <Container className="pb-4 lg:hidden">
          <SearchBar />
        </Container>

        {/* Navegación escritorio */}

        <div className="hidden border-t border-border lg:block">
          <Container>
            <nav
              aria-label="Navegación principal"
              className="flex items-center justify-center gap-7 xl:gap-9"
            >
              {mainNavigation.map((item) => (
                <NavigationLink
                  key={item.path}
                  item={item}
                  className="whitespace-nowrap py-4"
                />
              ))}
            </nav>
          </Container>
        </div>
      </header>

      {/* Menú lateral móvil */}

      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />

      {/* Carrito lateral de compras */}

      <CartDrawer open={isCartDrawerOpen} onClose={closeCartDrawer} />
    </>
  );
}
