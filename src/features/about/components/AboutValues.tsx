import { Heart, Gem, Handshake, Lightbulb } from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type { AboutValueIcon } from "../types/about.types";

import { aboutContent } from "../data/about.data";

/* =========================================
   MAPA DE ICONOS
========================================= */

const valueIcons: Record<AboutValueIcon, LucideIcon> = {
  heart: Heart,
  gem: Gem,
  handshake: Handshake,
  lightbulb: Lightbulb,
};

/* =========================================
   VALORES INSTITUCIONALES
========================================= */

export default function AboutValues() {
  const { values } = aboutContent;

  return (
    <section
      aria-labelledby="about-values-title"
      className="rounded-3xl border border-border bg-surface-alt px-6 py-12 sm:px-10 lg:px-14 lg:py-16"
    >
      {/* ENCABEZADO */}

      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
          Nuestra forma de ser
        </p>

        <h2
          id="about-values-title"
          className="font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Nuestros valores
        </h2>

        <p className="mt-4 leading-relaxed text-text-muted">
          Creemos en una moda que representa identidad, creatividad, respeto y
          expresión personal.
        </p>
      </div>

      {/* LISTADO DE VALORES */}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {values.map((value) => {
          const Icon = valueIcons[value.icon];

          return (
            <article
              key={value.id}
              className="group flex flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated motion-reduce:transform-none"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
              </div>

              <h3 className="font-heading text-lg font-bold text-text">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {value.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
