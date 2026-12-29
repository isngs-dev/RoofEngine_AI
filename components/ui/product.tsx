import type { ReactNode } from "react";

/* Building blocks for the product-interface visuals. */

/** One fictional homeowner is followed through the whole page. */
export const lead = {
  name: "Dana Whitfield",
  initials: "DW",
  job: "Roof replacement",
  roof: "Asphalt shingle, two-story",
  area: "Franklin, TN",
  source: "Google Ads",
  slot: "Tue, 10:00 AM",
};

/** Keeps "Follow-Up" on one line in narrow headings and labels. */
export function KeepTogether({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

/** A visual whose contents are decorative sample data. Assistive tech gets `label` instead. */
export function Mock({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={className}>
      <div aria-hidden className="contents">
        {children}
      </div>
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-panel border border-line bg-white text-navy shadow-panel ${className}`}>{children}</div>;
}

export function PanelHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-line px-4 py-2">
      <span className="text-[13px] font-semibold">{title}</span>
      {children}
    </div>
  );
}

const tones = {
  new: "bg-ember text-navy",
  active: "bg-ember/15 text-navy",
  done: "bg-navy text-white",
  idle: "bg-mist text-slate ring-1 ring-inset ring-line",
};

export function Status({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
  return <span className={`inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-[11px] leading-4 font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}

export function Initials({ children, strong = false }: { children: string; strong?: boolean }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-md text-[11px] font-bold ${strong ? "bg-navy text-white" : "bg-mist text-slate ring-1 ring-inset ring-line"}`}>{children}</span>
  );
}

export function Bubble({ from, children }: { from: "ai" | "homeowner"; children: ReactNode }) {
  return (
    <div className={`max-w-[86%] rounded-lg px-3 py-2 text-[13px] leading-[1.45] ${from === "ai" ? "self-start rounded-bl-sm bg-navy text-white" : "self-end rounded-br-sm bg-mist ring-1 ring-inset ring-line"}`}>
      {children}
    </div>
  );
}

export function Typing() {
  return (
    <div className="flex w-fit gap-1 self-start rounded-lg rounded-bl-sm bg-navy px-3 py-3">
      {[0, 0.15, 0.3].map((d) => (
        <span key={d} className="size-1.5 animate-blink rounded-full bg-white" style={{ animationDelay: `${d}s` }} />
      ))}
    </div>
  );
}
