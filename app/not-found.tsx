import Link from "next/link";
import { PageContainer } from "@/src/components/layout/page-container";
import { ROUTES } from "@/src/constants/routes";

export default function NotFound() {
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1">
      <PageContainer className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-foreground/60">404</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Página não encontrada</h1>
        <p className="max-w-xl text-foreground/75">
          O endereço informado não existe ou foi movido.
        </p>
        <Link
          href={ROUTES.home}
          className="inline-flex h-11 items-center rounded-sm bg-accent px-5 text-sm font-semibold uppercase tracking-[0.16em] text-accent-foreground"
        >
          Voltar para o início
        </Link>
      </PageContainer>
    </main>
  );
}
