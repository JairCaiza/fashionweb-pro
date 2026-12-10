import { Target, Eye } from "lucide-react";

import { aboutContent } from "../data/about.data";

/* =========================================
   MISIÓN Y VISIÓN
========================================= */

export default function MissionVision() {
  const { mission, vision } = aboutContent.missionVision;

  return (
    <section aria-labelledby="mission-vision-title" className="space-y-8">
      {/* ENCABEZADO */}

      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
          Nuestro propósito
        </p>

        <h2
          id="mission-vision-title"
          className="font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Lo que nos inspira
        </h2>

        <p className="mt-4 leading-relaxed text-text-muted">
          Principios que orientan nuestra propuesta de moda, identidad y
          atención al cliente.
        </p>
      </div>

      {/* TARJETAS */}

      <div className="grid gap-6 md:grid-cols-2">
        {/* MISIÓN */}

        <article className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-soft transition-shadow hover:shadow-elevated sm:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/5"
          />

          <div className="relative">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary">
              <Target size={32} strokeWidth={1.7} aria-hidden="true" />
            </div>

            <h3 className="font-heading text-2xl font-bold text-text">
              {mission.title}
            </h3>

            <div className="mt-4 h-1 w-12 rounded-full bg-primary" />

            <p className="mt-5 leading-relaxed text-text-muted">
              {mission.description}
            </p>
          </div>
        </article>

        {/* VISIÓN */}

        <article className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-soft transition-shadow hover:shadow-elevated sm:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-secondary/5"
          />

          <div className="relative">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
              <Eye size={32} strokeWidth={1.7} aria-hidden="true" />
            </div>

            <h3 className="font-heading text-2xl font-bold text-text">
              {vision.title}
            </h3>

            <div className="mt-4 h-1 w-12 rounded-full bg-secondary" />

            <p className="mt-5 leading-relaxed text-text-muted">
              {vision.description}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
