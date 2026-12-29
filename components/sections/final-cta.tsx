import { Cta } from "../ui/cta";
import { Reveal } from "../ui/motion";
import { lead, Mock } from "../ui/product";

const inbox = [
  { from: "Shingle supplier", subject: "Your monthly statement is ready", time: "4:30 PM" },
  { from: lead.name, subject: "Looking for someone to check our roof", time: "6:12 PM", unread: true },
  { from: "Office calendar", subject: "Reminder: crew meeting at 7:00 AM", time: "6:20 PM" },
];

/** The one all-orange moment on the page. The inbox runs edge to edge, with the inquiry pulled out of the pile. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="on-ember overflow-hidden">
      <div className="shell grid items-end gap-8 pt-[clamp(4.5rem,8vw,7rem)] pb-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16 lg:pb-20">
        <h2 id="final-title" className="h2 text-[clamp(2rem,1.1rem+3.2vw,3.75rem)]! leading-[1.03]!">
          Your Next Roofing Customer Could Already Be in Your Inbox.
        </h2>
        <div>
          <p className="lede font-medium">Give every inquiry a better chance with faster engagement and consistent follow-up.</p>
          <Cta location="final" className="mt-6 w-full" />
        </div>
      </div>
      <Mock label="Sample inbox where a new homeowner inquiry sits between two routine emails." className="block">
        {inbox.map((mail, i) => (
          <Reveal key={mail.from} y={0} x={mail.unread ? 60 : 0} delay={i * 0.1} className={mail.unread ? "relative z-10 -my-1 bg-white shadow-lift" : "border-t border-navy/25"}>
            <div className={`shell grid grid-cols-[1fr_auto] items-baseline gap-x-6 sm:grid-cols-[14rem_1fr_auto] ${mail.unread ? "py-7 text-lg font-semibold" : "py-4 text-[15px]"}`}>
              <span className="flex items-baseline gap-3">
                {mail.unread && <span className="size-2.5 shrink-0 rounded-full bg-ember" />}
                {mail.from}
              </span>
              <span className="max-sm:order-last max-sm:col-span-2">{mail.subject}</span>
              <span className="text-sm font-normal tabular-nums">{mail.time}</span>
            </div>
          </Reveal>
        ))}
      </Mock>
    </section>
  );
}
