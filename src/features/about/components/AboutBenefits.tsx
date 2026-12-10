import { ShoppingBag, MessageCircle, Truck, Sparkles } from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type { AboutBenefitIcon } from "../types/about.types";

import { aboutContent } from "../data/about.data";

/* =========================================
   MAPA DE ICONOS
========================================= */

const benefitIcons: Record<AboutBenefitIcon, LucideIcon> = {
  "shopping-bag": ShoppingBag,
  "message-circle": MessageCircle,
  truck: Truck,
  sparkles: Sparkles,
};

/* =========================================
   BENEFICIOS COMERCIALES
========================================= */

export default function AboutBenefits() {
  const { benefits } = aboutContent;

  return (
    <section aria-labelledby="about-benefits-title" className="space-y-8">
      {/* ENCABEZADO */}

      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
          Pensamos en ti
        </p>

        <h2
          id="about-benefits-title"
          className="font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          ¿Por qué elegirnos?
        </h2>

        <p className="mt-4 leading-relaxed text-text-muted">
          Una experiencia de compra digital diseñada para ayudarte a descubrir
          productos y encontrar tu estilo.
        </p>
      </div>

      {/* BENEFICIOS */}

      <div className="grid gap-5 sm:grid-cols-2">
        {benefits.map((benefit) => {
          const Icon = benefitIcons[benefit.icon];

          return (
            <article
              key={benefit.id}
              className="group flex items-start gap-5 rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all duration-300 hover:border-primary/30 hover:shadow-elevated sm:p-8"
            >
              {/* ICONO */}

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
              </div>

              {/* INFORMACIÓN */}

              <div>
                <h3 className="font-heading text-lg font-bold text-text">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {benefit.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
