import { useEffect, useState } from "react";

import { Home, ChevronRight, Info } from "lucide-react";

import { Link, useLocation } from "react-router-dom";

import Container from "../../../components/ui/Container";

import { ROUTES } from "../../../config/routes.config";

import { policies } from "../data/policies.data";

import PoliciesHero from "../components/PoliciesHero";
import PoliciesNavigation from "../components/PoliciesNavigation";
import PolicySection from "../components/PolicySection";
import PoliciesCTA from "../components/PoliciesCTA";
import Seo from "../../../components/seo/Seo";

export default function PoliciesPage() {
  const location = useLocation();

  const [activeId, setActiveId] = useState<string>(policies[0]?.id ?? "");

  /* =====================================
     NAVEGACIÓN MEDIANTE HASH
  ===================================== */

  useEffect(() => {
    const sectionId = location.hash.slice(1);

    if (!sectionId) return;

    const section = document.getElementById(sectionId);

    if (!section) return;

    const frame = window.requestAnimationFrame(() => {
      section.scrollIntoView({
        block: "start",
        behavior: "instant",
      });

      setActiveId(sectionId);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [location.hash]);

  /* =====================================
     DETECTAR SECCIÓN VISIBLE
  ===================================== */

  useEffect(() => {
    const sections = policies
      .map((policy) => document.getElementById(policy.id))
      .filter((section): section is HTMLElement => section !== null);

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );

        const visibleSection = visibleEntries[0];

        if (visibleSection) {
          setActiveId(visibleSection.target.id);
        }
      },
      {
        rootMargin: "-130px 0px -55% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-background">
      <Seo
        title="Políticas y condiciones"
        description="Consulta nuestras políticas de privacidad, condiciones de compra, entregas, devoluciones y métodos de pago."
        pathname="/politicas"
      />
      <Container className="pb-16 pt-6 lg:pb-24 lg:pt-8">
        {/* BREADCRUMB */}

        <nav aria-label="Ruta de navegación" className="mb-6 lg:mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link
                to={ROUTES.HOME}
                className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-primary"
              >
                <Home size={16} aria-hidden="true" />
                Inicio
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight size={15} className="text-text-muted" />
            </li>

            <li aria-current="page" className="font-semibold text-primary">
              Políticas comerciales
            </li>
          </ol>
        </nav>

        {/* CONTENIDO */}

        <div className="space-y-10 lg:space-y-14">
          <PoliciesHero />

          {/* AVISO DE PLANTILLA */}

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface-alt p-5">
            <Info
              size={22}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-bold text-text">
                Información comercial de demostración
              </p>

              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                Estas políticas forman parte de una plantilla comercial. Las
                condiciones definitivas deberán ser establecidas por el negocio
                responsable antes de iniciar operaciones comerciales.
              </p>
            </div>
          </div>

          {/* NAVEGACIÓN Y POLÍTICAS */}

          <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
            <PoliciesNavigation policies={policies} activeId={activeId} />

            <div className="min-w-0 space-y-8">
              {policies.map((policy) => (
                <PolicySection key={policy.id} policy={policy} />
              ))}
            </div>
          </div>

          <PoliciesCTA />
        </div>
      </Container>
    </div>
  );
}
