"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex flex-1 items-center">
      <div className="mx-auto w-full max-w-6xl space-y-4 px-6 py-16">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-foreground/60">Erro</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Não foi possível carregar esta página
        </h1>
        <p className="max-w-xl text-foreground/75">Tente novamente. Se o problema continuar, volte mais tarde.</p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
        >
          Tentar novamente
        </button>
      </div>
    </main>
  );
}
