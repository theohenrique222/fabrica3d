import Link from "next/link";
import { Container } from "@/src/components/layout/container";
import { ButtonLink } from "@/src/components/ui/button-link";
import { ArrowUpRightIcon } from "@/src/components/ui/icons";
import { PlaceholderBadge } from "@/src/components/ui/placeholder-badge";
import { SectionHeading } from "@/src/components/ui/section-heading";
import {
  WireframeObject,
  type WireframeVariant,
} from "@/src/components/visuals/wireframe-object";
import { ROUTES } from "@/src/constants/routes";
import { PORTFOLIO_PROJECTS } from "@/src/features/home/data/home-content";
import { cn } from "@/src/lib/utils";

type PortfolioCardProps = {
  title: string;
  category: string;
  description: string;
  visual: WireframeVariant;
  index: number;
  featured?: boolean;
  className?: string;
};

function PortfolioCard({
  title,
  category,
  description,
  visual,
  index,
  featured = false,
  className,
}: PortfolioCardProps) {
  return (
    <Link
      href={ROUTES.portfolio}
      className={cn(
        "group flex h-full flex-col border border-border bg-surface/40 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden border-b border-border bg-surface",
          featured ? "min-h-72 lg:min-h-96" : "min-h-44",
        )}
      >
        <div className="absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgb(45_212_255/0.11),transparent_58%)]"
          aria-hidden="true"
        />
        <WireframeObject
          variant={visual}
          className={cn(
            "absolute inset-0 text-accent/70 transition-transform duration-500 group-hover:scale-[1.025]",
            featured ? "p-10" : "p-8",
          )}
        />
        <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          Projeto / {String(index).padStart(2, "0")}
        </span>
        <PlaceholderBadge className="absolute right-5 top-5">Estudo</PlaceholderBadge>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
          {category}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">{description}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-foreground">
          Ver projeto
          <ArrowUpRightIcon className="size-3" />
        </span>
      </div>
    </Link>
  );
}

export function PortfolioSection() {
  const [featuredProject, ...otherProjects] = PORTFOLIO_PROJECTS;

  return (
    <section
      aria-labelledby="portfolio-title"
      className="border-b border-border bg-surface/15 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="portfolio-title"
            eyebrow="Portfólio"
            title="Projetos que saíram do arquivo"
            description="Estudos de forma, maquetes e peças conceituais que mostram como diferentes ideias podem ganhar corpo."
          />
          <ButtonLink href={ROUTES.portfolio} variant="secondary">
            Ver portfólio
            <ArrowUpRightIcon className="size-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {featuredProject ? (
            <PortfolioCard
              {...featuredProject}
              index={1}
              featured
              className="lg:col-span-7"
            />
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {otherProjects.map((project, index) => (
              <PortfolioCard
                key={project.title}
                {...project}
                index={index + 2}
              />
            ))}
          </div>
        </div>

        <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Projetos e imagens ilustrativos · Portfólio oficial em preparação
        </p>
      </Container>
    </section>
  );
}
