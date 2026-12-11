import Link from "next/link";
import { ROUTES } from "@/src/constants/routes";
import { SITE_NAME } from "@/src/constants/site";
import { cn } from "@/src/lib/utils";

type BrandProps = {
  className?: string;
};

export function Brand({ className }: BrandProps) {
  return (
    <Link
      href={ROUTES.home}
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label={`${SITE_NAME} — página inicial`}
    >
      <span className="relative grid size-9 place-items-center border border-border-strong bg-surface text-accent transition-colors group-hover:border-accent/60">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-5" fill="none">
          <path
            d="M16 3.5 27 9.8v12.4L16 28.5 5 22.2V9.8L16 3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="m5 9.8 11 6.4 11-6.4M16 16.2v12.3"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
            opacity="0.55"
          />
          <path d="M16 11.2v5" stroke="var(--gold)" strokeWidth="1.6" />
        </svg>
        <span
          className="absolute -right-px -top-px size-1.5 bg-gold"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold uppercase tracking-[0.14em] text-foreground">
          Fábrica <span className="text-accent">3D</span>
        </span>
        <span className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.3em] text-muted">
          Impressão 3D
        </span>
      </span>
    </Link>
  );
}
