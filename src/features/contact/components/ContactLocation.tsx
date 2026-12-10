import { MapPin, Navigation, Globe } from "lucide-react";

import { businessConfig } from "../../../config/business.config";

export default function ContactLocation() {
  const { location } = businessConfig;

  const address = [location.address, location.city, location.country]
    .filter(Boolean)
    .join(", ");

  const hasLocation = Boolean(location.address || location.city);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address,
  )}`;

  return (
    <section
      aria-labelledby="contact-location-title"
      className="overflow-hidden rounded-3xl border border-border bg-surface shadow-soft"
    >
      {/* REPRESENTACIÓN VISUAL */}

      <div className="relative isolate flex min-h-44 flex-col items-center justify-center overflow-hidden bg-surface-alt p-6">
        <div
          aria-hidden="true"
          className="absolute h-36 w-36 rounded-full border border-primary/15"
        />

        <div
          aria-hidden="true"
          className="absolute h-56 w-56 rounded-full border border-primary/10"
        />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-surface text-primary shadow-soft">
          <MapPin size={38} strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>

      {/* INFORMACIÓN */}

      <div className="p-6 sm:p-8">
        <h2
          id="contact-location-title"
          className="font-heading text-xl font-bold text-text"
        >
          Nuestra ubicación
        </h2>

        <div className="mt-4 flex items-start gap-3">
          <Globe
            size={19}
            className="mt-0.5 shrink-0 text-primary"
            aria-hidden="true"
          />

          <p className="text-sm leading-relaxed text-text-muted">
            {hasLocation
              ? address
              : "Consulta nuestra ubicación mediante los canales de atención."}
          </p>
        </div>

        {hasLocation && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <Navigation size={17} aria-hidden="true" />
            Ver en Google Maps
          </a>
        )}
      </div>
    </section>
  );
}
