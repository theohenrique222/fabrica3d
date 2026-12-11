import { SITE_NAME } from "@/src/constants/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between">
        <p>{SITE_NAME}</p>
        <p>Impressão 3D sob demanda e produtos personalizados.</p>
      </div>
    </footer>
  );
}
