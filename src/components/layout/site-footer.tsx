import Link from "next/link";
import { Brand } from "@/src/components/layout/brand";
import { Container } from "@/src/components/layout/container";
import { ArrowUpRightIcon } from "@/src/components/ui/icons";
import { PRIMARY_NAVIGATION } from "@/src/constants/navigation";
import { ROUTES } from "@/src/constants/routes";
import { SITE_DESCRIPTION, SITE_NAME } from "@/src/constants/site";
import type { NavigationItem } from "@/src/types/navigation";

const ACCOUNT_LINKS: NavigationItem[] = [
  { label: "Entrar", href: ROUTES.login },
  { label: "Criar conta", href: ROUTES.register },
  { label: "Meus pedidos", href: ROUTES.accountOrders },
  { label: "Meus orçamentos", href: ROUTES.accountQuotes },
];

const INSTITUTIONAL_LINKS: NavigationItem[] = [
  { label: "Sobre a fábrica", href: ROUTES.about },
  { label: "Contato", href: ROUTES.contact },
  { label: "Categorias", href: ROUTES.categories },
];

type FooterColumnProps = {
  title: string;
  links: NavigationItem[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <nav aria-label={title}>
      <h2 className="font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-foreground">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/20">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,0.7fr)]">
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              {SITE_DESCRIPTION}
            </p>
            <Link
              href={ROUTES.quote}
              className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent transition-colors hover:text-foreground"
            >
              Solicitar orçamento
              <ArrowUpRightIcon className="size-3.5" />
            </Link>
          </div>

          <FooterColumn title="Navegar" links={PRIMARY_NAVIGATION} />
          <FooterColumn title="Conta" links={ACCOUNT_LINKS} />
          <FooterColumn title="Institucional" links={INSTITUTIONAL_LINKS} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE_NAME}. Todos os direitos reservados.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em]">
            Impressão 3D sob demanda · Projetos personalizados
          </p>
        </div>
      </Container>
    </footer>
  );
}
