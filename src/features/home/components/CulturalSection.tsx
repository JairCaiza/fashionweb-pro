import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container";
import ProductImage from "../../../components/ui/ProductImage";
import CulturalDivider from "../../../components/ui/CulturalDivider";

import { getCategoryRoute } from "../../../config/routes.config";

export default function CulturalSection() {
  return (
    <section className="bg-surface-alt py-14 md:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Imagen editorial */}

          <div className="relative">
            <ProductImage
              src="/images/collections/identidad-cultural.webp"
              alt="Prendas y textiles inspirados en la identidad cultural andina"
              wrapperClassName="aspect-[4/5] rounded-3xl sm:aspect-square"
            />

            <div className="absolute bottom-5 left-5 rounded-xl bg-surface px-5 py-4 shadow-card">
              <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">
                Nuestra inspiración
              </p>

              <p className="mt-1 font-heading text-lg font-bold">
                Raíces & Estilo
              </p>
            </div>
          </div>

          {/* Contenido */}

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Más que moda
            </span>

            <h2 className="mt-5 font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
              La identidad nunca
              <span className="block text-primary">pasa de moda.</span>
            </h2>

            <CulturalDivider className="my-7 max-w-64" />

            <p className="leading-relaxed text-text-muted md:text-lg">
              La moda también es una forma de expresar nuestra historia, nuestra
              creatividad y nuestra identidad.
            </p>

            <p className="mt-5 leading-relaxed text-text-muted">
              Descubre propuestas inspiradas en la riqueza cultural andina,
              donde los textiles, los bordados y el diseño contemporáneo
              encuentran nuevas formas de expresión.
            </p>

            <Link
              to={getCategoryRoute("moda-puruha")}
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Descubrir moda Puruhá
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
