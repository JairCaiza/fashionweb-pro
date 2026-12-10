import {
  MessageCircle,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

export default function PoliciesCTA() {
  return (
    <section
      aria-labelledby="policies-cta-title"
      className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-12 text-center shadow-elevated sm:px-12 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-white/10"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
          <ShieldCheck size={32} aria-hidden="true" />
        </div>

        <h2
          id="policies-cta-title"
          className="font-heading text-3xl font-bold text-white sm:text-4xl"
        >
          ¿Tienes alguna inquietud?
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
          Estamos disponibles para resolver tus dudas sobre nuestros productos,
          pedidos y condiciones comerciales.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to={ROUTES.CONTACT}
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-primary transition-colors hover:bg-white/90"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Contactar con nosotros
            <ArrowRight size={17} aria-hidden="true" />
          </Link>

          <Link
            to={ROUTES.CATALOG}
            className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
          >
            <ShoppingBag size={20} aria-hidden="true" />
            Explorar catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
