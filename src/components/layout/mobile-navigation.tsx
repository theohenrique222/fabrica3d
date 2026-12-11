"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ROUTES } from "@/src/constants/routes";
import type { NavigationItem } from "@/src/types/navigation";
import {
  CartIcon,
  CloseIcon,
  MenuIcon,
  UserIcon,
} from "@/src/components/ui/icons";

type MobileNavigationProps = {
  items: NavigationItem[];
};

export function MobileNavigation({ items }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex size-10 items-center justify-center border border-border text-muted transition-colors hover:border-accent/50 hover:text-foreground"
      >
        <span className="sr-only">{isOpen ? "Fechar menu" : "Abrir menu"}</span>
        {isOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      {isOpen ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-background/95 shadow-2xl shadow-black/40 backdrop-blur-xl"
        >
          <nav aria-label="Navegação móvel" className="mx-auto w-full max-w-7xl px-5 py-2 sm:px-8">
            <ul>
              {items.map((item, index) => (
                <li key={item.href} className="border-b border-border/70 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-4 text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    {item.label}
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                      0{index + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-3 py-5">
              <Link
                href={ROUTES.account}
                onClick={closeMenu}
                className="inline-flex h-11 items-center justify-center gap-2 border border-border text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/50 hover:text-foreground"
              >
                <UserIcon className="size-4" />
                Conta
              </Link>
              <Link
                href={ROUTES.cart}
                onClick={closeMenu}
                className="inline-flex h-11 items-center justify-center gap-2 border border-border text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/50 hover:text-foreground"
              >
                <CartIcon className="size-4" />
                Carrinho
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
