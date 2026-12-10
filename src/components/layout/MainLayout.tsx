import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

import PageLoader from "../feedback/PageLoader";

/* =========================================
   LAYOUT PRINCIPAL
========================================= */

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Accesibilidad */}

      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-primary px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Ir al contenido principal
      </a>

      {/* Control de desplazamiento */}

      <ScrollToTop />

      {/* Barra de anuncios */}

      <AnnouncementBar />

      {/* Navegación principal */}

      <Navbar />

      {/* Contenido dinámico */}

      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Pie de página */}

      <Footer />
    </div>
  );
}
