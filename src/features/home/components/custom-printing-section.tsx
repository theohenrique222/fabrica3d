import { Container } from "@/src/components/layout/container";
import { ButtonLink } from "@/src/components/ui/button-link";
import { ArrowRightIcon } from "@/src/components/ui/icons";
import { WireframeObject } from "@/src/components/visuals/wireframe-object";
import { ROUTES } from "@/src/constants/routes";
import { QUOTE_STEPS } from "@/src/features/home/data/home-content";

export function CustomPrintingSection() {
  return (
    <section
      aria-labelledby="custom-title"
      className="relative overflow-hidden border-b border-border py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid opacity-[0.1]" />
        <div className="absolute -right-40 top-1/2 size-[520px] -translate-y-1/2 bg-[radial-gradient(circle,rgb(216_178_95/0.08),transparent_66%)]" />
      </div>

      <Container className="relative grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16">
        <div>
          <p className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            Orçamento personalizado
          </p>
          <h2
            id="custom-title"
            className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
          >
            Sua ideia não precisa caber em um catálogo.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
            Envie referências, medidas ou o conceito do seu projeto. A solicitação
            é analisada para orientar material, viabilidade e as condições da
            produção sob medida.
          </p>

          <ol className="mt-8 border-y border-border">
            {QUOTE_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[auto_1fr] gap-4 border-b border-border/60 py-4 last:border-b-0 sm:gap-5"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-gold">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.quote} variant="gold">
              Solicitar orçamento
              <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={ROUTES.contact} variant="secondary">
              Falar com a fábrica
            </ButtonLink>
          </div>
        </div>

        <div className="border border-border bg-surface/60">
          <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            <span>Entrada / Projeto</span>
            <span className="text-gold">Sob medida</span>
          </div>

          <div className="relative aspect-square overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgb(45_212_255/0.13),transparent_58%)]"
              aria-hidden="true"
            />
            <WireframeObject
              variant="lattice"
              className="absolute inset-0 p-12 text-accent/65"
            />

            <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              Referência
            </span>
            <span className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              Conceito
            </span>
            <span className="absolute bottom-5 right-5 font-mono text-[9px] uppercase tracking-[0.18em] text-gold">
              Proposta
            </span>

            <span
              className="absolute left-4 top-4 size-8 border-l border-t border-gold/35"
              aria-hidden="true"
            />
            <span
              className="absolute right-4 top-4 size-8 border-r border-t border-gold/35"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-4 left-4 size-8 border-b border-l border-gold/35"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-4 right-4 size-8 border-b border-r border-gold/35"
              aria-hidden="true"
            />
          </div>

          <div className="flex items-center justify-between border-t border-border/70 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            <span>Visual ilustrativo</span>
            <span>F3D / Briefing</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
