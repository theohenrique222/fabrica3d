import { BenefitsSection } from "@/src/features/home/components/benefits-section";
import { CustomPrintingSection } from "@/src/features/home/components/custom-printing-section";
import { FeaturedCategoriesSection } from "@/src/features/home/components/featured-categories-section";
import { FeaturedProductsSection } from "@/src/features/home/components/featured-products-section";
import { HeroSection } from "@/src/features/home/components/hero-section";
import { PortfolioSection } from "@/src/features/home/components/portfolio-section";

export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1">
      <HeroSection />
      <FeaturedCategoriesSection />
      <FeaturedProductsSection />
      <PortfolioSection />
      <CustomPrintingSection />
      <BenefitsSection />
    </main>
  );
}
