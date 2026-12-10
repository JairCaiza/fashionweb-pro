import { useState } from "react";

import { Sparkles, CheckCircle2, ArrowRight, ImageOff } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import { aboutContent } from "../data/about.data";

/* =========================================
   IDENTIDAD CULTURAL
========================================= */

export default function CulturalIdentity() {
  const [imageError, setImageError] = useState(false);

  const { culturalIdentity } = aboutContent;

  return (
    <section
      aria-labelledby="cultural-identity-title"
      className="overflow-hidden rounded-3xl border border-border bg-surface shadow-soft"
    >
      <div className="grid lg:grid-cols-2">
        {/* CONTENIDO */}

        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-semibold text-primary">
            <Sparkles size={16} aria-hidden="true" />

            {culturalIdentity.eyebrow}
          </div>

          <h2
            id="cultural-identity-title"
            className="font-heading text-3xl font-bold leading-tight text-text sm:text-4xl"
          >
            {culturalIdentity.title}
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-primary" />

          <p className="mt-6 leading-relaxed text-text-muted">
            {culturalIdentity.description}
          </p>

          {/* CARACTERÍSTICAS */}

          <ul className="mt-7 space-y-4">
            {culturalIdentity.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-primary"
                  aria-hidden="true"
                />

                <span className="text-sm font-medium leading-relaxed text-text">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>

          {/* ACCIÓN */}

          <div className="mt-8">
            <Link
              to={ROUTES.COLLECTIONS}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              Descubre nuestras colecciones
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* IMAGEN CULTURAL */}

        <div className="relative min-h-80 overflow-hidden bg-surface-alt lg:min-h-120">
          {!imageError ? (
            <img
              src={culturalIdentity.image.src}
              alt={culturalIdentity.image.alt}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-muted">
              <ImageOff size={44} strokeWidth={1.5} aria-hidden="true" />

              <span className="text-sm">Imagen no disponible</span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-8 pb-8 pt-24">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
              Tradición e identidad
            </p>

            <p className="mt-2 font-heading text-2xl font-bold text-white">
              Raíces que inspiran
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
