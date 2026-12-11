import { ROUTES } from "@/src/constants/routes";
import type { NavigationItem } from "@/src/types/navigation";

export const PRIMARY_NAVIGATION: NavigationItem[] = [
  { label: "Início", href: ROUTES.home },
  { label: "Catálogo", href: ROUTES.products },
  { label: "Portfólio", href: ROUTES.portfolio },
  { label: "Orçamentos", href: ROUTES.quote },
];
