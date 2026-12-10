import { useState } from "react";

import { BookOpen, Quote, ImageOff } from "lucide-react";

import { aboutContent } from "../data/about.data";

/* =========================================
   HISTORIA DEL NEGOCIO
========================================= */

export default function AboutStory() {
  const [imageError, setImageError] = useState(false);

  const { story } = aboutContent;

  return (
    <section
      aria-labelledby="about-story-title"
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      {/* IMAGEN */}

      <div className="relative min-h-80 overflow-hidden rounded-3xl border border-border bg-surface-alt shadow-soft sm:min-h-110">
        {!imageError ? (
          <img
            src={story.image.src}
            alt={story.image.alt}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-muted">
            <ImageOff size={44} strokeWidth={1.5} aria-hidden="true" />

            <span className="text-sm">Imagen no disponible</span>
          </div>
        )}
      </div>

      {/* CONTENIDO */}

      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-semibold text-primary">
          <BookOpen size={16} aria-hidden="true" />

          {story.eyebrow}
        </div>

        <h2
          id="about-story-title"
          className="font-heading text-3xl font-bold leading-tight text-text sm:text-4xl"
        >
          {story.title}
        </h2>

        <div className="mt-5 h-1 w-16 rounded-full bg-primary" />

        <div className="mt-6 space-y-4">
          {story.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-text-muted"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* FRASE INSTITUCIONAL */}

        <blockquote className="mt-8 flex items-start gap-4 rounded-2xl border-l-4 border-primary bg-surface-alt p-6">
          <Quote
            size={30}
            className="shrink-0 text-primary"
            aria-hidden="true"
          />

          <p className="font-heading text-lg font-semibold italic leading-relaxed text-text">
            {story.quote}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
