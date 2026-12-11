import Link from "next/link";
import { Container } from "@/src/components/layout/container";
import { ArrowUpRightIcon } from "@/src/components/ui/icons";
import { PlaceholderBadge } from "@/src/components/ui/placeholder-badge";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { ROUTES } from "@/src/constants/routes";
import { FEATURED_CATEGORIES } from "@/src/features/home/data/home-content";

export function FeaturedCategoriesSection() {
  return (
    <section
      aria-labelledby="categories-title"
      className="border-b border-border py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="categories-title"
            eyebrow="Catálogo"
            title="Linhas para começar a explorar"
            description="Uma seleção ilustrativa das frentes que a Fábrica 3D atende, do objeto decorativo à peça técnica."
          />
          <PlaceholderBadge>Seleção ilustrativa</PlaceholderBadge>
        </div>

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_CATEGORIES.map((category, index) => (
            <li key={category.name}>
              <Link
                href={ROUTES.products}
                className="group relative flex min-h-48 flex-col justify-between overflow-hidden bg-surface p-6 transition-colors hover:bg-surface-raised"
              >
                <span
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                  0{index + 1}
                </span>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {category.name}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
                    {category.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-foreground">
                    Explorar
                    <ArrowUpRightIcon className="size-3" />
                  </span>
                </div>

                <span
                  className="absolute bottom-0 right-0 size-12 border-l border-t border-border/60 transition-colors group-hover:border-accent/30"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
