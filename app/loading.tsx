import { PageContainer } from "@/src/components/layout/page-container";

export default function Loading() {
  return (
    <main className="flex-1" aria-busy="true">
      <PageContainer>
        <p className="text-sm text-foreground/70">Carregando...</p>
      </PageContainer>
    </main>
  );
}
