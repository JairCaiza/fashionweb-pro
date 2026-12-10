import { ShieldCheck, Sparkles, LockKeyhole } from "lucide-react";

import { policiesHero } from "../data/policies.data";

export default function PoliciesHero() {
  return (
    <section
      aria-labelledby="policies-hero-title"
      className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface-alt px-6 py-14 text-center shadow-soft sm:px-12 lg:py-20"
    >
      {/* DECORACIÓN */}

      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-primary/10"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full border border-primary/10"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-light text-primary">
          <ShieldCheck size={40} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles size={15} aria-hidden="true" />

          {policiesHero.eyebrow}
        </div>

        <h1
          id="policies-hero-title"
          className="font-heading text-4xl font-bold leading-tight text-text sm:text-5xl lg:text-6xl"
        >
          {policiesHero.title}{" "}
          <span className="text-primary">{policiesHero.highlightedText}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          {policiesHero.description}
        </p>

        <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <LockKeyhole size={17} aria-hidden="true" />
          Información clara para tu compra
        </div>
      </div>
    </section>
  );
}
