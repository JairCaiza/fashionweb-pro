import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";
import { ROUTES } from "../../config/routes.config";

interface ComingSoonProps {
  title: string;
  description: string;
}

export default function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-light text-primary">
          <ShoppingBag size={34} />
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
          FashionWeb Pro
        </p>

        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">{title}</h1>

        <p className="mt-5 leading-relaxed text-text-muted">{description}</p>

        <Link
          to={ROUTES.HOME}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>
      </div>
    </Container>
  );
}
