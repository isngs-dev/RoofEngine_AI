"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, CalendarCheck, Check, CircleAlert, LoaderCircle, Megaphone, MessagesSquare, PanelTop, Send } from "lucide-react";
import Link from "next/link";
import { type InputHTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
import { type Control, type FieldErrors, type FieldPath, useForm, type UseFormRegisterReturn, useWatch } from "react-hook-form";
import { track, trackLead } from "@/lib/analytics";
import { type Lead, LEAD_SOURCES, LEAD_VOLUMES, type LeadInput, leadSchema } from "@/lib/lead";
import { ease } from "../ui/motion";

type Name = FieldPath<LeadInput>;
/** Unanswered radio groups start empty, which the schema rejects with a readable message. */
type Draft = Omit<LeadInput, "leadSource" | "leadVolume"> & { leadSource: LeadInput["leadSource"] | ""; leadVolume: LeadInput["leadVolume"] | "" };

const steps: { title: string; fields: Name[] }[] = [
  { title: "Your Business", fields: ["fullName", "company", "email", "phone", "website"] },
  { title: "Your Marketing", fields: ["serviceArea", "leadSource", "leadVolume"] },
  { title: "Your Challenges", fields: ["challenge"] },
];
const LAST = steps.length - 1;

const defaultValues: Draft = { fullName: "", company: "", email: "", phone: "", website: "", serviceArea: "", leadSource: "", leadVolume: "", challenge: "" };

type Result = { kind: "idle" } | { kind: "error"; message: string } | { kind: "sent"; delivered: boolean };

export function LeadForm({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<Result>({ kind: "idle" });
  const heading = useRef<HTMLHeadingElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const loadedAt = useRef(0);
  const submissionId = useRef("");
  const started = useRef(false);
  const sending = useRef(false);

  const {
    control,
    register,
    handleSubmit,
    trigger,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Draft, unknown, Lead>({ resolver: zodResolver(leadSchema) as never, defaultValues });

  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);

  // Move keyboard and screen reader users to the new step or the confirmation, but not on first load.
  const mounted = useRef(false);
  const sent = result.kind === "sent";
  useEffect(() => {
    if (mounted.current) heading.current?.focus();
    mounted.current = true;
  }, [step, sent]);

  const go = (to: number) => {
    setResult({ kind: "idle" });
    setStep(to);
  };

  const next = async () => {
    if (!(await trigger(steps[step].fields, { shouldFocus: true }))) return;
    track("form_step_complete", { step: step + 1, step_name: steps[step].title });
    go(step + 1);
  };

  const submit = async (lead: Lead) => {
    if (sending.current) return;
    sending.current = true;
    setResult({ kind: "idle" });
    // Kept across retries so the server can recognize a repeat of the same request.
    submissionId.current ||= crypto.randomUUID();
    let reason = "network";
    let message = "We couldn't reach the server. Check your connection and try again.";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, submissionId: submissionId.current, fax: honeypot.current?.value ?? "", elapsed: Date.now() - loadedAt.current }),
        signal: AbortSignal.timeout(20_000),
      });
      reason = `http_${res.status}`;
      const body = (await res.json()) as { ok: boolean; delivered?: boolean; error?: string; fields?: Record<string, string> };
      if (res.ok && body.ok) {
        track("form_step_complete", { step: LAST + 1, step_name: steps[LAST].title });
        if (body.delivered) trackLead(submissionId.current);
        setResult({ kind: "sent", delivered: Boolean(body.delivered) });
        return;
      }
      if (body.error) message = body.error;
      const bad = Object.entries(body.fields ?? {}).filter(([k]) => k in defaultValues) as [Name, string][];
      for (const [name, text] of bad) setError(name, { message: text });
      if (bad.length) setStep(steps.findIndex((s) => s.fields.includes(bad[0][0])));
    } catch {
      // The defaults above already describe a network failure.
    } finally {
      sending.current = false;
    }
    track("form_submit_error", { reason });
    setResult({ kind: "error", message });
  };

  // Fields are checked on Continue, then re-checked on every change until fixed. Validating on blur
  // would add or remove messages mid-click and slide the buttons out from under the pointer.
  const field = {
    errors,
    register: (name: Name) => register(name, { onChange: () => void (errors[name] && trigger(name)) }),
  };

  return (
    <div className="shell grid gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 xl:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        {children}
        <PlanCard control={control} />
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-white text-navy shadow-float max-sm:-mx-2 lg:min-h-[39rem]">
        {/* One segment per step. */}
        <ol aria-label="Form progress" className="grid grid-cols-3 gap-2 px-5 pt-5 sm:gap-3 sm:px-10 sm:pt-8">
          {steps.map((s, i) => (
            <li key={s.title} aria-current={i === step && !sent ? "step" : undefined} className="min-w-0">
              <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-surface">
                <span className={`block h-full origin-left rounded-full bg-bright transition-transform duration-500 ease-out ${i <= step || sent ? "" : "scale-x-0"}`} />
              </span>
              <span className={`mt-2.5 flex items-center gap-1.5 text-[13px] leading-tight font-medium sm:text-[14px] ${i === step && !sent ? "" : "text-body"}`}>
                {(i < step || sent) && <Check className="size-4 shrink-0 text-action max-sm:hidden" strokeWidth={2.5} aria-label="Done" />}
                {s.title}
              </span>
            </li>
          ))}
        </ol>
        <div className="p-5 pt-7 sm:p-10 sm:pt-8">
        {result.kind === "sent" ? (
          <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-6 sm:py-12">
            <span aria-hidden className="grid size-14 place-items-center rounded-full bg-action text-white">
              <Check className="size-7" strokeWidth={2.75} />
            </span>
            <h3 ref={heading} tabIndex={-1} className="h2 mt-7 outline-none">
              {result.delivered ? "Your request is in." : "Test submission accepted."}
            </h3>
            <p className="lede mt-4 text-body">
              {result.delivered
                ? "Thanks for telling us about your roofing business. We'll review your answers and reach out using the contact details you gave us."
                : "This site is running in development mode without a lead destination, so nothing was delivered. Set LEAD_WEBHOOK_URL to receive real leads."}
            </p>
          </m.div>
        ) : (
          <>
            <h3 className="h3 text-[1.625rem]">Get Your Free Roofing Growth Plan</h3>
            <p className="mt-1.5 text-body">Three quick steps.</p>

            <form
              noValidate
              className="mt-6"
              onSubmit={(e) => {
                if (step === LAST) return void handleSubmit(submit, () => setStep(firstBadStep(errors)))(e);
                e.preventDefault();
                void next();
              }}
              onInput={() => {
                if (started.current) return;
                started.current = true;
                track("form_start");
              }}
            >
              {/* Honeypot: off-screen, unreachable by keyboard, ignored by assistive tech. */}
              <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                <label>
                  Fax
                  <input ref={honeypot} name="fax_number" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <AnimatePresence initial={false}>
              <m.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }}>
                <h4 ref={heading} tabIndex={-1} className="sr-only">
                  Step {step + 1} of {steps.length}: {steps[step].title}
                </h4>
                {step === 0 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field {...field} name="fullName" label="Full Name" autoComplete="name" />
                    <Field {...field} name="company" label="Roofing Company Name" autoComplete="organization" />
                    <Field {...field} name="email" label="Business Email" type="email" inputMode="email" autoComplete="email" />
                    <Field {...field} name="phone" label="Phone Number" type="tel" inputMode="tel" autoComplete="tel" />
                    <Field {...field} name="website" label="Website URL" optional inputMode="url" autoComplete="url" autoCapitalize="none" className="sm:col-span-2" />
                  </div>
                )}
                {step === 1 && (
                  <div className="space-y-7">
                    <Field {...field} name="serviceArea" label="Business Location / Service Area" autoComplete="off" />
                    <Choices {...field} name="leadSource" legend="How are you currently getting leads?" options={LEAD_SOURCES} />
                    <Choices {...field} name="leadVolume" legend="Approximately how many leads do you receive monthly?" options={LEAD_VOLUMES} />
                  </div>
                )}
                {step === LAST && (
                  <div>
                    <label htmlFor="challenge" className="block text-[14px] font-semibold text-pretty">
                      What&apos;s your biggest challenge when it comes to converting roofing leads? <Optional />
                    </label>
                    <textarea
                      id="challenge"
                      rows={5}
                      aria-invalid={Boolean(errors.challenge)}
                      aria-describedby={errors.challenge ? "challenge-error" : undefined}
                      {...field.register("challenge")}
                      className={`${control_} mt-2 resize-y py-3 leading-relaxed`}
                    />
                    <FieldError id="challenge-error" message={errors.challenge?.message} />
                  </div>
                )}
              </m.div>
              </AnimatePresence>

              <div role="alert">
                {result.kind === "error" && (
                  <p className="mt-6 flex gap-3 rounded-lg border border-danger/40 bg-[#fdf3f2] p-4 text-[15px] leading-snug">
                    <CircleAlert className="mt-px size-5 shrink-0 text-danger" aria-hidden />
                    {result.message}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                {step > 0 && (
                  <button type="button" disabled={isSubmitting} onClick={() => go(step - 1)} className="btn btn-quiet">
                    Previous
                  </button>
                )}
                <button type="submit" disabled={isSubmitting} className="btn flex-1">
                  {step < LAST ? "Continue" : isSubmitting ? "Sending" : "Get My Free Growth Plan"}
                  {isSubmitting ? <LoaderCircle className="size-[1.125rem] animate-spin" aria-hidden /> : <ArrowRight className="size-[1.125rem]" strokeWidth={2.25} aria-hidden />}
                </button>
              </div>
            </form>
            <div className="mt-6 space-y-1 text-[13px] leading-relaxed text-pretty text-body">
              <p>No obligation. No complicated process.</p>
              <p>
                We use these details to prepare your growth plan and contact you about it. Read our{" "}
                <Link href="/privacy-policy" className="font-medium text-navy underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </>
        )}
        </div>
      </div>
    </div>
  );
}

const planParts = [
  { icon: Megaphone, name: "Advertising", text: "Google and Meta campaigns" },
  { icon: PanelTop, name: "Landing page", text: "Turning clicks into inquiries" },
  { icon: MessagesSquare, name: "AI Sales Assistant", text: "Replies and project details" },
  { icon: Send, name: "Automated follow-ups", text: "Texts and emails on schedule" },
  { icon: CalendarCheck, name: "Inspection scheduling", text: "Straight to your calendar" },
];

/** Fills in with the visitor's own answers. Desktop only: on phones it would push the form down. */
function PlanCard({ control }: { control: Control<Draft, unknown, Lead> }) {
  const [company, area] = useWatch({ control, name: ["company", "serviceArea"] });
  return (
    <div className="mt-9 hidden max-w-md rounded-2xl bg-navy p-6 text-white shadow-float lg:block">
      <h3 className="text-[13px] font-medium text-sky">What your growth plan covers</h3>
      <p className="mt-1.5 truncate text-[1.25rem] leading-snug font-semibold tracking-tight">{company.trim() || "Your roofing company"}</p>
      <p className="truncate text-[14px] text-white/80">{area.trim() || "Your service area"}</p>
      <ul className="mt-5 border-t border-white/15 pt-5">
        {planParts.map(({ icon: Icon, name, text }) => (
          <li key={name} className="group relative flex items-center gap-3.5 pb-4 last:pb-0">
            <span aria-hidden className="absolute top-9 bottom-0 left-[1.0625rem] w-0.5 bg-white/20 group-last:hidden" />
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-action">
              <Icon className="size-4" strokeWidth={2} />
            </span>
            <span className="min-w-0 leading-snug">
              <span className="block text-[15px] font-semibold">{name}</span>
              <span className="block text-[13px] text-white/80">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function firstBadStep(errors: FieldErrors<Draft>) {
  const i = steps.findIndex((s) => s.fields.some((f) => errors[f]));
  return i === -1 ? LAST : i;
}

const control_ =
  "block w-full rounded-lg border border-edge bg-white px-3.5 text-[16px] transition-[border-color,box-shadow] outline-none hover:border-blue focus:border-bright focus:shadow-[0_0_0_3px_rgb(54_120_232/0.25)] aria-invalid:border-danger";

type FieldProps = { name: Name; register: (name: Name) => UseFormRegisterReturn; errors: FieldErrors<Draft> };

function Field({ name, label, optional, register, errors, className = "", ...input }: FieldProps & { label: string; optional?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  const message = errors[name]?.message;
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-[14px] font-semibold">
        {label} {optional && <Optional />}
      </label>
      <input id={name} type="text" {...input} required={!optional} aria-invalid={Boolean(message)} aria-describedby={message ? `${name}-error` : undefined} {...register(name)} className={`${control_} mt-1.5 h-12`} />
      <FieldError id={`${name}-error`} message={message} />
    </div>
  );
}

function Choices({ name, legend, options, register, errors }: FieldProps & { legend: string; options: readonly string[] }) {
  const message = errors[name]?.message;
  return (
    <fieldset aria-describedby={message ? `${name}-error` : undefined}>
      <legend className="text-[14px] font-semibold text-pretty">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="flex min-h-11 cursor-pointer items-center rounded-lg border border-edge px-4 text-[15px] font-medium transition-colors hover:border-blue hover:bg-surface has-checked:border-action has-checked:bg-action has-checked:text-white has-focus-visible:shadow-[0_0_0_3px_rgb(54_120_232/0.4)]"
          >
            <input type="radio" value={o} required {...register(name)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={message} />
    </fieldset>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} role="alert" className="mt-1.5 text-sm font-medium text-danger">
      {message}
    </p>
  ) : null;
}

const Optional = () => <span className="font-normal text-body">(optional)</span>;
