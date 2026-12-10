import {
  FileText,
  ShieldCheck,
  Truck,
  RefreshCw,
  CreditCard,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type { Policy, PolicyIcon } from "../types/policies.types";

interface PolicySectionProps {
  policy: Policy;
}

const policyIcons: Record<PolicyIcon, LucideIcon> = {
  "file-text": FileText,
  "shield-check": ShieldCheck,
  truck: Truck,
  "refresh-cw": RefreshCw,
  "credit-card": CreditCard,
  sparkles: Sparkles,
};

export default function PolicySection({ policy }: PolicySectionProps) {
  const Icon = policyIcons[policy.icon];

  return (
    <section
      id={policy.id}
      aria-labelledby={`${policy.id}-title`}
      className="scroll-mt-32 rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8 lg:p-10"
    >
      {/* ENCABEZADO */}

      <div className="mb-8 border-b border-border pb-8">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
        </div>

        <h2
          id={`${policy.id}-title`}
          className="font-heading text-2xl font-bold leading-tight text-text sm:text-3xl"
        >
          {policy.title}
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
          {policy.description}
        </p>
      </div>

      {/* CONTENIDO */}

      <div className="space-y-8">
        {policy.sections.map((section) => (
          <article key={section.title} className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-text">
              {section.title}
            </h3>

            {section.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-7 text-text-muted sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            {section.items && section.items.length > 0 && (
              <ul className="space-y-3 rounded-2xl bg-background p-5">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-primary"
                      aria-hidden="true"
                    />

                    <span className="text-sm leading-relaxed text-text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
