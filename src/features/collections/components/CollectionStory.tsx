import { Heart, Palette, Sparkles, BookOpen } from "lucide-react";

import type { CollectionSummary } from "../types/collections.types";

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionStoryProps {
  collection: CollectionSummary;
}

/* =========================================
   CONTENIDO EDITORIAL
========================================= */

const collectionStories: Record<string, string> = {
  "identidad-cultural":
    "La moda también es una forma de expresar nuestras raíces. Esta propuesta invita a descubrir prendas inspiradas en la identidad Puruhá, combinando referencias culturales con diferentes maneras de vestir y expresar la personalidad.",

  "esencia-contemporanea":
    "Una selección pensada para acompañarte en diferentes momentos del día. Descubre prendas versátiles que puedes combinar para crear un estilo propio, equilibrando comodidad y elegancia.",

  "raices-andinas":
    "Los colores, las texturas y las expresiones culturales de la región andina son la inspiración de esta colección. Una invitación a explorar la moda desde una perspectiva que valora la identidad y la diversidad.",

  "detalles-artesanales":
    "Los pequeños detalles pueden transformar una combinación. Descubre accesorios y piezas inspiradas en el diseño artesanal que te permiten complementar tus prendas y expresar tu personalidad.",
};

/* =========================================
   VALORES DE LA COLECCIÓN
========================================= */

const values = [
  {
    id: "identity",
    icon: Heart,
    title: "Identidad",
    description: "Expresa tu personalidad a través de la moda.",
  },
  {
    id: "design",
    icon: Palette,
    title: "Inspiración",
    description: "Descubre colores, texturas y propuestas diferentes.",
  },
  {
    id: "style",
    icon: Sparkles,
    title: "Estilo propio",
    description: "Combina prendas y accesorios a tu manera.",
  },
];

/* =========================================
   HISTORIA DE LA COLECCIÓN
========================================= */

export default function CollectionStory({ collection }: CollectionStoryProps) {
  const story = collectionStories[collection.id] ?? collection.description;

  return (
    <section
      aria-labelledby="collection-story-title"
      className="my-12 rounded-3xl border border-border bg-surface-alt px-6 py-10 sm:my-16 sm:px-12 sm:py-14"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* =================================
            HISTORIA
        ================================= */}

        <div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-primary shadow-soft">
            <BookOpen size={26} strokeWidth={1.7} aria-hidden="true" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">
            Inspiración y estilo
          </p>

          <h2
            id="collection-story-title"
            className="mt-3 font-heading text-3xl font-bold text-text sm:text-4xl"
          >
            La esencia de esta colección
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
            {story}
          </p>

          <p className="mt-6 font-heading text-lg font-semibold italic text-primary">
            {collection.subtitle}.
          </p>
        </div>

        {/* =================================
            VALORES
        ================================= */}

        <div className="grid gap-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.id}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-heading text-base font-bold text-text">
                    {value.title}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-text-muted">
                    {value.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
