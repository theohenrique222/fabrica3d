import Link from "next/link";
import { Brand } from "@/src/components/layout/brand";
import { Container } from "@/src/components/layout/container";
import { MobileNavigation } from "@/src/components/layout/mobile-navigation";
import { CartIcon, UserIcon } from "@/src/components/ui/icons";
import { PRIMARY_NAVIGATION } from "@/src/constants/navigation";
import { ROUTES } from "@/src/constants/routes";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <Container className="relative flex h-16 items-center justify-between gap-4 sm:h-20">
        <Brand />

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {PRIMARY_NAVIGATION.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex h-10 items-center px-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.account}
            className="inline-flex h-10 items-center gap-2 border border-transparent px-2.5 text-muted transition-colors hover:text-foreground sm:px-3"
          >
            <UserIcon className="size-5" />
            <span className="sr-only xl:not-sr-only xl:text-[10px] xl:font-semibold xl:uppercase xl:tracking-[0.16em]">
              Conta
            </span>
          </Link>
          <Link
            href={ROUTES.cart}
            className="inline-flex h-10 items-center gap-2 border border-transparent px-2.5 text-muted transition-colors hover:text-foreground sm:px-3"
          >
            <CartIcon className="size-5" />
            <span className="sr-only xl:not-sr-only xl:text-[10px] xl:font-semibold xl:uppercase xl:tracking-[0.16em]">
              Carrinho
            </span>
          </Link>
          <MobileNavigation items={PRIMARY_NAVIGATION} />
        </div>
      </Container>
    </header>
  );
}
