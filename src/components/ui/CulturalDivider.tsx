import { cn } from "../../utils/cn";

interface CulturalDividerProps {
  className?: string;
}

export default function CulturalDivider({ className }: CulturalDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex w-full items-center justify-center gap-2", className)}
    >
      <span className="h-px max-w-24 flex-1 bg-border" />

      <span className="h-2 w-2 rotate-45 bg-secondary" />

      <span className="h-3 w-3 rotate-45 bg-accent" />

      <span className="h-4 w-4 rotate-45 bg-primary" />

      <span className="h-3 w-3 rotate-45 bg-accent" />

      <span className="h-2 w-2 rotate-45 bg-secondary" />

      <span className="h-px max-w-24 flex-1 bg-border" />
    </div>
  );
}
