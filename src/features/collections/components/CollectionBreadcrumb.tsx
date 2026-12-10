import { Home, ChevronRight } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionBreadcrumbProps {
  collectionName: string;
}

/* =========================================
   NAVEGACIÓN DE COLECCIÓN
========================================= */

export default function CollectionBreadcrumb({
  collectionName,
}: CollectionBreadcrumbProps) {
  return (
    <nav aria-label="Ruta de navegación" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
        {/* Inicio */}

        <li>
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-primary"
          >
            <Home size={16} aria-hidden="true" />
            Inicio
          </Link>
        </li>

        {/* Separador */}

        <li aria-hidden="true">
          <ChevronRight size={15} className="text-text-muted" />
        </li>

        {/* Colecciones */}

        <li>
          <Link
            to={ROUTES.COLLECTIONS}
            className="text-text-muted transition-colors hover:text-primary"
          >
            Colecciones
          </Link>
        </li>

        {/* Separador */}

        <li aria-hidden="true">
          <ChevronRight size={15} className="text-text-muted" />
        </li>

        {/* Colección actual */}

        <li aria-current="page" className="font-semibold text-primary">
          {collectionName}
        </li>
      </ol>
    </nav>
  );
}
