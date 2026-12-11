import { Container } from "@/src/components/layout/container";
import { ButtonLink } from "@/src/components/ui/button-link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/src/components/ui/icons";
import { ROUTES } from "@/src/constants/routes";
import { HeroVisual } from "@/src/features/home/components/hero-visual";
import { HERO_CAPABILITIES } from "@/src/features/home/data/home-content";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[560px] w-[980px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(45_212_255/0.08),transparent_66%)]" />
        <div className="absolute inset-0 bg-grid opacity-[0.12]" />
      </div>

      <Container className="relative grid items-center gap-14 py-16 md:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2.5 border border-border bg-surface/60 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            <span className="size-1.5 bg-accent" aria-hidden="true" />
            Impressão 3D · Design · Produção sob demanda
          </p>

          <h1
            id="hero-title"
            className="mt-7 max-w-3xl text-balance text-[2.6rem] font-bold leading-[1.03] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.15rem]"
          >
            Da ideia à peça, com{" "}
            <span className="text-accent">precisão industrial</span>.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Produtos impressos em 3D, peças sob medida e projetos personalizados
            em um só lugar. Unimos design, tecnologia e produção sob demanda para
            materializar o que você imagina.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.products} variant="primary">
              Explorar catálogo
              <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={ROUTES.quote} variant="secondary">
              Solicitar orçamento
              <ArrowUpRightIcon className="size-4" />
            </ButtonLink>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {HERO_CAPABILITIES.map((capability) => (
              <div key={capability.label} className="bg-background/90 px-4 py-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  {capability.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  {capability.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
