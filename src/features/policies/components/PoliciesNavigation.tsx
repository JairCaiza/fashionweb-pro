import {
  FileText,
  ShieldCheck,
  Truck,
  RefreshCw,
  CreditCard,
  Sparkles,
  ChevronRight,
  BookOpen,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type { Policy, PolicyIcon } from "../types/policies.types";

interface PoliciesNavigationProps {
  policies: Policy[];
  activeId: string;
}

const policyIcons: Record<PolicyIcon, LucideIcon> = {
  "file-text": FileText,
  "shield-check": ShieldCheck,
  truck: Truck,
  "refresh-cw": RefreshCw,
  "credit-card": CreditCard,
  sparkles: Sparkles,
};

export default function PoliciesNavigation({
  policies,
  activeId,
}: PoliciesNavigationProps) {
  return (
    <nav
      aria-label="Navegación de políticas"
      className="rounded-3xl border border-border bg-surface p-5 shadow-soft lg:sticky lg:top-28"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
          <BookOpen size={22} aria-hidden="true" />
        </div>

        <div>
          <h2 className="font-heading text-base font-bold text-text">
            Contenido
          </h2>

          <p className="text-xs text-text-muted">Políticas comerciales</p>
        </div>
      </div>

      <ul className="space-y-2">
        {policies.map((policy) => {
          const Icon = policyIcons[policy.icon];

          const isActive = activeId === policy.id;

          return (
            <li key={policy.id}>
              <a
                href={`#${policy.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-center gap-3 rounded-xl px-4 py-4 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary-light text-primary"
                    : "text-text-muted hover:bg-surface-alt hover:text-primary"
                }`}
              >
                <Icon size={20} className="shrink-0" aria-hidden="true" />

                <span className="flex-1">{policy.shortTitle}</span>

                <ChevronRight
                  size={16}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
