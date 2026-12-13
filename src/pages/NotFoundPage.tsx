import { ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../components/ui/Container";
import { ROUTES } from "../config/routes.config";
import Seo from "../components/seo/Seo";

export default function NotFoundPage() {
  return (
    <Container className="flex min-h-[65vh] items-center justify-center py-16">
      <Seo
        title="Página no encontrada"
        description="La página que estás buscando no está disponible."
        noIndex
      />
      <div className="animate-fade-up text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary-light text-secondary">
          <Search size={35} />
        </div>

        <p className="mt-5 font-heading text-8xl font-extrabold text-primary md:text-9xl">
          404
        </p>

        <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">
          Página no encontrada
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-relaxed text-text-muted">
          La página que estás buscando no existe o ha cambiado de ubicación.
        </p>

        <Link
          to={ROUTES.HOME}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <ArrowLeft size={19} />
          Volver al inicio
        </Link>
      </div>
    </Container>
  );
}
