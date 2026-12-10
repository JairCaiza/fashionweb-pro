import { Link } from "react-router-dom";

import { ROUTES } from "../../config/routes.config";
import { brandConfig } from "../../config/brand.config";
import { businessConfig } from "../../config/business.config";
import { cn } from "../../utils/cn";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

const sizes = {
  sm: "text-2xl",
  md: "text-3xl",
  lg: "text-4xl",
};

export default function Logo({
  size = "md",
  showTagline = true,
  className,
}: LogoProps) {
  return (
    <Link
      to={ROUTES.HOME}
      aria-label={`${businessConfig.name} - Inicio`}
      className={cn("inline-flex shrink-0 flex-col", className)}
    >
      <span
        className={cn(
          "font-heading font-extrabold leading-none",
          "tracking-tighter text-text",
          sizes[size],
        )}
      >
        {brandConfig.logoText}
        <span className="text-primary">.</span>
      </span>

      {showTagline && (
        <span className="mt-1.5 text-[9px] font-bold tracking-[0.22em] text-secondary">
          {brandConfig.tagline}
        </span>
      )}
    </Link>
  );
}
