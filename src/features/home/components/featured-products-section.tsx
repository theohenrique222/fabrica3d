import { Container } from "@/src/components/layout/container";
import { ProductCard } from "@/src/components/catalog/product-card";
import { ButtonLink } from "@/src/components/ui/button-link";
import { ArrowUpRightIcon } from "@/src/components/ui/icons";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { ROUTES } from "@/src/constants/routes";
import { FEATURED_PRODUCTS } from "@/src/features/home/data/home-content";

export function FeaturedProductsSection() {
  return (
    <section
      aria-labelledby="products-title"
      className="border-b border-border py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionHeading
              id="products-title"
              eyebrow="Destaques"
              title="Peças com presença"
              description="Uma amostra visual do tipo de objeto que nasce na Fábrica 3D. O catálogo oficial será publicado com produtos, variações e disponibilidade reais."
            />
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-gold">
              Conteúdo demonstrativo · Preços sob consulta
            </p>
          </div>
          <ButtonLink href={ROUTES.products} variant="secondary">
            Ver catálogo completo
            <ArrowUpRightIcon className="size-4" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURED_PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.name}
              name={product.name}
              category={product.category}
              description={product.description}
              tags={product.tags}
              visual={product.visual}
              index={index + 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
