import Link from "next/link";
import { PageContainer } from "@/src/components/layout/page-container";
import { ROUTES } from "@/src/constants/routes";
import { SITE_DESCRIPTION, SITE_NAME } from "@/src/constants/site";

const plannedAreas = [
  "Catálogo de produtos",
  "Orçamentos personalizados",
  "Carrinho e checkout",
  "Conta do cliente",
  "Painel administrativo",
];

export default function Home() {
  return (
    <main className="flex-1">
      <PageContainer className="flex flex-col gap-10">
        <section className="max-w-3xl space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-foreground/60">
            Base do projeto
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {SITE_NAME}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-foreground/75">{SITE_DESCRIPTION}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={ROUTES.products}
              className="inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Ver produtos
            </Link>
            <Link
              href={ROUTES.quote}
              className="inline-flex h-11 items-center rounded-full border border-black/15 px-5 text-sm font-medium text-foreground transition-colors hover:bg-black/[.04]"
            >
              Solicitar orçamento
            </Link>
          </div>
        </section>

        <section aria-labelledby="planned-areas" className="space-y-4">
          <h2 id="planned-areas" className="text-xl font-semibold tracking-tight text-foreground">
            Áreas previstas
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plannedAreas.map((area) => (
              <li
                key={area}
                className="rounded-2xl border border-black/10 bg-black/[.02] px-5 py-4 text-sm text-foreground/80"
              >
                {area}
              </li>
            ))}
          </ul>
        </section>
      </PageContainer>
    </main>
  );
}
