import { ShoppingBag, UserRound, MessageCircle, Check } from "lucide-react";

/* =========================================
   PROPIEDADES
========================================= */

interface CheckoutStepsProps {
  currentStep?: 1 | 2 | 3;
}

/* =========================================
   CONFIGURACIÓN DE PASOS
========================================= */

const steps = [
  {
    id: 1,
    title: "Mi bolsa",
    description: "Productos seleccionados",
    icon: ShoppingBag,
  },
  {
    id: 2,
    title: "Tus datos",
    description: "Información del pedido",
    icon: UserRound,
  },
  {
    id: 3,
    title: "Enviar solicitud",
    description: "Coordinar por WhatsApp",
    icon: MessageCircle,
  },
] as const;

/* =========================================
   INDICADOR DE PROGRESO
========================================= */

export default function CheckoutSteps({ currentStep = 2 }: CheckoutStepsProps) {
  return (
    <section
      aria-label="Progreso del pedido"
      className="mb-8 rounded-2xl border border-border bg-surface px-3 py-6 shadow-soft sm:px-6 lg:mb-10"
    >
      <ol className="flex items-start">
        {steps.map((step, index) => {
          const Icon = step.icon;

          const isCompleted = step.id < currentStep;

          const isCurrent = step.id === currentStep;

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className="relative flex min-w-0 flex-1 flex-col items-center text-center"
            >
              {/* Línea de conexión */}

              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`absolute left-1/2 top-6 h-0.5 w-full ${
                    isCompleted ? "bg-success" : "bg-border"
                  }`}
                />
              )}

              {/* Icono del paso */}

              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors sm:h-14 sm:w-14 ${
                  isCompleted
                    ? "border-success bg-success text-white"
                    : isCurrent
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-text-muted"
                }`}
              >
                {isCompleted ? (
                  <Check size={23} aria-hidden="true" />
                ) : (
                  <Icon size={22} aria-hidden="true" />
                )}
              </div>

              {/* Número del paso */}

              <span className="mt-3 text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Paso {step.id}
              </span>

              {/* Título */}

              <p
                className={`mt-1 px-1 text-xs font-bold sm:text-sm ${
                  isCurrent ? "text-primary" : "text-text"
                }`}
              >
                {step.title}
              </p>

              {/* Descripción */}

              <p className="mt-1 hidden px-2 text-xs text-text-muted sm:block">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
