import { Container } from "@/src/components/layout/container";
import {
  CrosshairIcon,
  LayersIcon,
  PackageIcon,
  PenToolIcon,
} from "@/src/components/ui/icons";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { SERVICE_BENEFITS } from "@/src/features/home/data/home-content";

const BENEFIT_ICONS = {
  precision: CrosshairIcon,
  materials: LayersIcon,
  custom: PenToolIcon,
  tracking: PackageIcon,
};

export function BenefitsSection() {
  return (
    <section
      aria-labelledby="benefits-title"
      className="border-b border-border py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="benefits-title"
            eyebrow="Serviços"
            title="Uma fábrica por trás de cada peça"
            description="Do primeiro contato ao acompanhamento da produção, o processo é pensado para tornar cada projeto claro e viável."
          />
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            <span className="text-gold">F3D</span> / Processo
          </p>
        </div>

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.icon];

            return (
              <li key={benefit.title} className="bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center border border-border bg-surface text-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {benefit.description}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
