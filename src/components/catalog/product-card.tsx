import Link from "next/link";
import { ArrowUpRightIcon } from "@/src/components/ui/icons";
import { PlaceholderBadge } from "@/src/components/ui/placeholder-badge";
import {
  WireframeObject,
  type WireframeVariant,
} from "@/src/components/visuals/wireframe-object";
import { ROUTES } from "@/src/constants/routes";
import { cn } from "@/src/lib/utils";

export type ProductCardProps = {
  name: string;
  category: string;
  description: string;
  tags: readonly string[];
  visual: WireframeVariant;
  index: number;
  href?: string;
  className?: string;
};

export function ProductCard({
  name,
  category,
  description,
  tags,
  visual,
  index,
  href = ROUTES.products,
  className,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col border border-border bg-surface/50 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface">
        <div className="absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_65%_32%,rgb(45_212_255/0.13),transparent_58%)]"
          aria-hidden="true"
        />
        <WireframeObject
          variant={visual}
          className="absolute inset-0 p-7 text-accent/75 transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          F3D / {String(index).padStart(2, "0")}
        </span>
        <PlaceholderBadge className="absolute right-4 top-4">Ilustrativo</PlaceholderBadge>
        <span
          className="absolute bottom-0 right-0 size-10 border-l border-t border-gold/25"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent/80">
          {category}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">{name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">{description}</p>

        <ul aria-label="Atributos ilustrativos" className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
            Preço sob consulta
          </span>
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent transition-colors hover:text-foreground"
          >
            Ver detalhes
            <ArrowUpRightIcon className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
