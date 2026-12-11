import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
};

export function PageContainer({ children, className }: PageContainerProps) {
  const baseClassName = "mx-auto w-full max-w-6xl px-6 py-12 sm:py-16";

  return <div className={className ? `${baseClassName} ${className}` : baseClassName}>{children}</div>;
}
