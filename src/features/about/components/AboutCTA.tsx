import { ArrowRight, ShoppingBag, MessageCircle, Sparkles } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import { aboutContent } from "../data/about.data";

/* =========================================
   LLAMADA A LA ACCIÓN
========================================= */

export default function AboutCTA() {
  const { cta } = aboutContent;

  return (
    <section
      aria-labelledby="about-cta-title"
      className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center shadow-elevated sm:px-12 lg:py-20"
    >
      {/* ELEMENTOS DECORATIVOS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/5"
      />

      {/* CONTENIDO */}

      <div className="relative mx-auto max-w-3xl">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10">
          <ShoppingBag
            size={38}
            strokeWidth={1.5}
            className="text-white"
            aria-hidden="true"
          />
        </div>

        <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/90">
          <Sparkles size={15} aria-hidden="true" />
          Tu estilo comienza aquí
        </div>

        <h2
          id="about-cta-title"
          className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
        >
          {cta.title}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          {cta.description}
        </p>

        {/* ACCIONES */}

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to={ROUTES.CATALOG}
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-primary transition-colors hover:bg-white/90"
          >
            {cta.primaryLabel}

            <ArrowRight size={19} aria-hidden="true" />
          </Link>

          <Link
            to={ROUTES.CONTACT}
            className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <MessageCircle size={19} aria-hidden="true" />

            {cta.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
