import type { WireframeVariant } from "@/src/components/visuals/wireframe-object";

export type FeaturedCategory = {
  name: string;
  description: string;
};

export type FeaturedProduct = {
  name: string;
  category: string;
  description: string;
  tags: readonly string[];
  visual: WireframeVariant;
};

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  visual: WireframeVariant;
};

export type ServiceBenefit = {
  icon: "precision" | "materials" | "custom" | "tracking";
  title: string;
  description: string;
};

export const FEATURED_CATEGORIES: readonly FeaturedCategory[] = [
  {
    name: "Decoração",
    description: "Objetos de presença para transformar ambientes e presentear.",
  },
  {
    name: "Utilidades",
    description: "Soluções funcionais para o dia a dia, criadas com intenção.",
  },
  {
    name: "Colecionáveis",
    description: "Peças autorais e personagens para coleções que ganham vida.",
  },
  {
    name: "Peças técnicas",
    description: "Componentes e protótipos para projetos de engenharia e design.",
  },
  {
    name: "Presentes",
    description: "Ideias personalizadas para datas e pessoas especiais.",
  },
  {
    name: "Projetos autorais",
    description: "Formas experimentais e séries limitadas de estudo.",
  },
];

export const FEATURED_PRODUCTS: readonly FeaturedProduct[] = [
  {
    name: "Vaso paramétrico",
    category: "Decoração",
    description:
      "Formas orgânicas exploradas em camadas, com presença escultural e alto contraste.",
    tags: ["Geometria", "Camadas"],
    visual: "vase",
  },
  {
    name: "Luminária orbital",
    category: "Iluminação",
    description:
      "Estudo de forma para uma peça de mesa com linhas contínuas e acabamento marcante.",
    tags: ["Conceito", "Mesa"],
    visual: "orb",
  },
  {
    name: "Módulo modular",
    category: "Organização",
    description:
      "Volumes combináveis para bancada, pensados para diferentes arranjos e usos.",
    tags: ["Modular", "Bancada"],
    visual: "module",
  },
  {
    name: "Estrutura lattice",
    category: "Peças técnicas",
    description:
      "Padrão estrutural exploratório para protótipos e aplicações sob medida.",
    tags: ["Protótipo", "Estrutura"],
    visual: "lattice",
  },
];

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    title: "Vaso Camadas",
    category: "Design paramétrico",
    description:
      "Exploração de volumes e repetição de camadas para uma peça decorativa de presença marcante.",
    visual: "vase",
  },
  {
    title: "Maquete Modular",
    category: "Arquitetura",
    description:
      "Estudo de volumes para representação física de um conceito arquitetônico.",
    visual: "module",
  },
  {
    title: "Luminária Orbital",
    category: "Produto",
    description:
      "Geometria contínua e detalhes de encaixe para um objeto de iluminação conceitual.",
    visual: "orb",
  },
];

export const SERVICE_BENEFITS: readonly ServiceBenefit[] = [
  {
    icon: "precision",
    title: "Leitura precisa do projeto",
    description:
      "Cada solicitação é analisada com atenção à geometria, ao uso e ao acabamento desejado.",
  },
  {
    icon: "materials",
    title: "Curadoria de materiais",
    description:
      "Orientação sobre materiais e acabamentos adequados a cada tipo de peça.",
  },
  {
    icon: "custom",
    title: "Personalização real",
    description:
      "Projetos sob medida, de presentes e objetos de decoração a componentes técnicos.",
  },
  {
    icon: "tracking",
    title: "Acompanhamento próximo",
    description:
      "Comunicação clara em cada etapa, do primeiro orçamento à produção.",
  },
];

export const QUOTE_STEPS = [
  {
    title: "Envie sua ideia",
    description: "Compartilhe referências, medidas e o objetivo da peça.",
  },
  {
    title: "Receba uma proposta",
    description:
      "A solicitação é analisada para orientar material, viabilidade e condições.",
  },
  {
    title: "Acompanhe a produção",
    description:
      "Após a aprovação, o projeto segue para produção com acompanhamento.",
  },
] as const;

export const HERO_CAPABILITIES = [
  { label: "Design", value: "Paramétrico" },
  { label: "Produção", value: "Sob demanda" },
  { label: "Projetos", value: "Personalizados" },
] as const;
