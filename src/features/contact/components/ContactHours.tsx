import { Clock, CalendarDays, Info } from "lucide-react";

import { contactSchedule } from "../data/contact.data";

export default function ContactHours() {
  return (
    <section
      aria-labelledby="contact-hours-title"
      className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
        <Clock size={27} aria-hidden="true" />
      </div>

      <h2
        id="contact-hours-title"
        className="font-heading text-xl font-bold text-text"
      >
        Horarios de atención
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-text-muted">
        Consulta nuestra disponibilidad para recibir atención personalizada.
      </p>

      <div className="mt-6 divide-y divide-border">
        {contactSchedule.map((schedule) => (
          <div key={schedule.id} className="flex items-start gap-3 py-4">
            <CalendarDays
              size={18}
              className="mt-0.5 shrink-0 text-primary"
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-semibold text-text">{schedule.days}</p>

              <p className="mt-1 text-xs text-text-muted">{schedule.hours}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-xl bg-surface-alt p-4">
        <Info size={18} className="shrink-0 text-primary" aria-hidden="true" />

        <p className="text-xs leading-relaxed text-text-muted">
          Los horarios pueden variar durante feriados y fechas especiales.
        </p>
      </div>
    </section>
  );
}
