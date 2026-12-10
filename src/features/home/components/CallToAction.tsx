import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container";

import { ROUTES } from "../../../config/routes.config";

export default function CallToAction() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-white md:px-12 md:py-20">
          {/* Decoración */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rotate-45 rounded-3xl border border-white/15"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rotate-45 rounded-3xl border border-white/15"
          />

          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">
              Encuentra algo especial
            </p>

            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight md:text-5xl">
              Tu próxima prenda favorita te espera.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/90">
              Explora nuestras categorías y descubre nuevas formas de expresar
              tu estilo.
            </p>

            <Link
              to={ROUTES.CATALOG}
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-primary transition-colors hover:bg-surface-alt"
            >
              Explorar catálogo
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
