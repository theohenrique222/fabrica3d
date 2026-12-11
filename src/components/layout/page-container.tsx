import type { ReactNode } from "react";
import { Container } from "@/src/components/layout/container";
import { cn } from "@/src/lib/utils";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
};

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <Container className={cn("py-12 sm:py-16", className)}>{children}</Container>
  );
}
