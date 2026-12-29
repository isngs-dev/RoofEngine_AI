import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="shell grid gap-8 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-28">
      <h1 className="h2">{title}</h1>
      <div className="lede max-w-2xl space-y-5 text-body lg:pt-2 [&_h2]:pt-5 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy">{children}</div>
    </article>
  );
}
