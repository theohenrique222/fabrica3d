import Link from "next/link";
import { ROUTES } from "@/src/constants/routes";
import { SITE_NAME } from "@/src/constants/site";
import type { NavigationItem } from "@/src/types/navigation";

const navigationItems: NavigationItem[] = [
  { label: "Produtos", href: ROUTES.products },
  { label: "Orçamento", href: ROUTES.quote },
  { label: "Portfólio", href: ROUTES.portfolio },
  { label: "Contato", href: ROUTES.contact },
];

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 bg-background/95">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href={ROUTES.home} className="text-lg font-semibold tracking-tight text-foreground">
          {SITE_NAME}
        </Link>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap items-center gap-4 text-sm text-foreground/80 sm:gap-6">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
