import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

export type ButtonLinkVariant = "primary" | "secondary" | "gold";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  className?: string;
};

const VARIANT_STYLES: Record<ButtonLinkVariant, string> = {
  primary:
    "border-accent bg-accent text-accent-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  secondary:
    "border-border-strong bg-transparent text-foreground hover:border-accent hover:bg-accent/10 hover:text-accent",
  gold: "border-gold/45 bg-gold/10 text-gold hover:border-gold hover:bg-gold hover:text-background",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2.5 rounded-sm border px-6 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors sm:text-xs",
        VARIANT_STYLES[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
