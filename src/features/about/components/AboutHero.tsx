import { useState } from "react";

import { ArrowRight, Sparkles, ImageOff } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import { businessConfig } from "../../../config/business.config";

import { aboutContent } from "../data/about.data";

/* =========================================
   HERO INSTITUCIONAL
========================================= */

export default function AboutHero() {
  const [imageError, setImageError] = useState(false);

  const { hero } = aboutContent;

  return (
    <section
      aria-labelledby="about-hero-title"
      className="overflow-hidden rounded-3xl border border-border bg-surface shadow-soft"
    >
      <div className="grid lg:grid-cols-2">
        {/* INFORMACIÓN PRINCIPAL */}

        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 lg:py-20">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-semibold text-primary">
            <Sparkles size={16} aria-hidden="true" />

            {hero.eyebrow}
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-text-muted">
            {businessConfig.name}
          </p>

          <h1
            id="about-hero-title"
            className="font-heading text-4xl font-bold leading-tight text-text sm:text-5xl xl:text-6xl"
          >
            {hero.title}{" "}
            <span className="text-primary">{hero.highlightedText}</span>
          </h1>

          <div className="mt-6 h-1 w-20 rounded-full bg-primary" />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={ROUTES.COLLECTIONS}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              Descubre nuestras colecciones
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-4 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
            >
              Contáctanos
            </Link>
          </div>
        </div>

        {/* IMAGEN PRINCIPAL */}

        <div className="relative min-h-96 overflow-hidden bg-surface-alt lg:min-h-140">
          {!imageError ? (
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              fetchPriority="high"
              decoding="async"
              onError={() => setImageError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-muted">
              <ImageOff size={48} strokeWidth={1.5} aria-hidden="true" />

              <span className="text-sm">Imagen no disponible</span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-8 pb-8 pt-24">
            <p className="font-heading text-xl font-semibold text-white sm:text-2xl">
              {businessConfig.slogan}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
