import { useState } from "react";
import type { FormEvent } from "react";

import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getSearchRoute } from "../../config/routes.config";
import { cn } from "../../utils/cn";

interface SearchBarProps {
  className?: string;
  onSearch?: () => void;
}

export default function SearchBar({ className, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = query.trim();

    if (!value) return;

    navigate(getSearchRoute(value));

    onSearch?.();
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "flex w-full items-center gap-3",
        "rounded-full border border-border",
        "bg-background px-4 py-3",
        "transition-colors focus-within:border-primary",
        className,
      )}
    >
      <Search
        size={20}
        className="shrink-0 text-text-muted"
        aria-hidden="true"
      />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="¿Qué estás buscando?"
        aria-label="Buscar productos"
        maxLength={100}
        className="min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />

      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Limpiar búsqueda"
          className="text-text-muted hover:text-primary"
        >
          <X size={16} />
        </button>
      )}

      <button
        type="submit"
        disabled={!query.trim()}
        className="shrink-0 text-xs font-bold text-primary transition-colors hover:text-primary-hover disabled:opacity-40"
      >
        Buscar
      </button>
    </form>
  );
}
