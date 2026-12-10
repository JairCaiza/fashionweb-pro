import { Link, useLocation } from "react-router-dom";

import type { NavigationItem } from "../../config/navigation.config";
import { cn } from "../../utils/cn";

interface NavigationLinkProps {
  item: NavigationItem;
  className?: string;
  onClick?: () => void;
}

export default function NavigationLink({
  item,
  className,
  onClick,
}: NavigationLinkProps) {
  const location = useLocation();

  const [pathname, search = ""] = item.path.split("?");

  const targetParams = new URLSearchParams(search);

  const currentParams = new URLSearchParams(location.search);

  const targetCategory = targetParams.get("categoria");

  const currentCategory = currentParams.get("categoria");

  const isActive =
    location.pathname === pathname && targetCategory === currentCategory;

  return (
    <Link
      to={item.path}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-sm font-semibold transition-colors",
        "hover:text-primary",
        isActive || item.highlighted ? "text-primary" : "text-text",
        className,
      )}
    >
      {item.label}
    </Link>
  );
}
