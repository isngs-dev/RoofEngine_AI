import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="shell py-16 lg:py-24">
      <h1 className="h2">{title}</h1>
      <div className="lede mt-8 max-w-2xl space-y-5 text-slate [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy">{children}</div>
    </article>
  );
}
