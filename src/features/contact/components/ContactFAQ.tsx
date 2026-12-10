import { useState } from "react";

import { HelpCircle, Plus, Minus, ArrowRight } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import { contactFAQs } from "../data/contact.data";

export default function ContactFAQ() {
  const [activeId, setActiveId] = useState<string | null>(null);

  function toggleFAQ(id: string) {
    setActiveId((previous) => (previous === id ? null : id));
  }

  return (
    <section aria-labelledby="contact-faq-title" className="space-y-8">
      {/* ENCABEZADO */}

      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <HelpCircle size={30} aria-hidden="true" />
        </div>

        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
          Resolvemos tus inquietudes
        </p>

        <h2
          id="contact-faq-title"
          className="font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Preguntas frecuentes
        </h2>

        <p className="mt-4 leading-relaxed text-text-muted">
          Encuentra respuestas a las consultas más habituales sobre nuestros
          productos y servicios.
        </p>
      </div>

      {/* PREGUNTAS */}

      <div className="mx-auto max-w-4xl space-y-3">
        {contactFAQs.map((faq) => {
          const isOpen = activeId === faq.id;

          const buttonId = `faq-button-${faq.id}`;

          const panelId = `faq-panel-${faq.id}`;

          return (
            <article
              key={faq.id}
              className={`overflow-hidden rounded-2xl border bg-surface transition-colors ${
                isOpen ? "border-primary/40 shadow-soft" : "border-border"
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span
                    className={`text-sm font-semibold sm:text-base ${
                      isOpen ? "text-primary" : "text-text"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    {isOpen ? (
                      <Minus size={18} aria-hidden="true" />
                    ) : (
                      <Plus size={18} aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="border-t border-border px-5 py-5 sm:px-6"
              >
                <p className="text-sm leading-relaxed text-text-muted">
                  {faq.answer}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* POLÍTICAS */}

      <div className="text-center">
        <Link
          to={ROUTES.POLICIES}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Consultar políticas comerciales
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
