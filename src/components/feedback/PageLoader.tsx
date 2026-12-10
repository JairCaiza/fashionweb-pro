import { businessConfig } from "../../config/business.config";

export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] flex-col items-center justify-center bg-background px-4"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-primary-light" />

        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />

        <span className="font-heading text-xl font-extrabold text-primary">
          f.
        </span>
      </div>

      <p className="mt-5 font-heading text-sm font-semibold text-text">
        {businessConfig.name}
      </p>

      <p className="mt-2 text-xs text-text-muted">Cargando contenido...</p>
    </div>
  );
}
