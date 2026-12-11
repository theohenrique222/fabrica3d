import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type PlaceholderBadgeProps = {
  children?: ReactNode;
  className?: string;
};

export function PlaceholderBadge({
  children = "Conteúdo ilustrativo",
  className,
}: PlaceholderBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-gold/30 bg-gold/[0.06] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-gold",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
      {children}
    </span>
  );
}
