"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, m } from "framer-motion";
import { Check, CircleAlert, LoaderCircle } from "lucide-react";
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
    register,
    control,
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
    <div className="shell grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 xl:gap-24">
      <div className="lg:pb-20">
        {children}
        <PlanSheet control={control} />
      </div>

      {/* The sheet hangs over the edge of the navy into the section below. */}
      <div className="relative -mb-16 self-start overflow-hidden rounded-panel bg-white text-navy shadow-lift [--btn-fill:var(--color-navy)] [--btn-ink:#fff] max-sm:-mx-2 lg:-mb-24 lg:min-h-[45rem]">
        <div className="h-1.5 bg-line" aria-hidden>
          <m.div className="h-full origin-left bg-ember" initial={false} animate={{ scaleX: sent ? 1 : (step + 1) / (steps.length + 1) }} transition={{ duration: 0.6, ease }} />
        </div>
        <div className="p-5 pt-7 sm:p-10 sm:pt-9">
        {result.kind === "sent" ? (
          <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-6 sm:py-12">
            <span aria-hidden className="grid size-14 place-items-center rounded-panel bg-ember text-navy">
              <Check className="size-7" strokeWidth={2.75} />
            </span>
            <h3 ref={heading} tabIndex={-1} className="h2 mt-7 text-[1.75rem]! outline-none">
              {result.delivered ? "Your request is in." : "Test submission accepted."}
            </h3>
            <p className="lede mt-4 text-slate">
              {result.delivered
                ? "Thanks for telling us about your roofing business. We'll review your answers and reach out using the contact details you gave us."
                : "This site is running in development mode without a lead destination, so nothing was delivered. Set LEAD_WEBHOOK_URL to receive real leads."}
            </p>
          </m.div>
        ) : (
          <>
            <h3 className="font-display text-2xl font-bold tracking-tight">Get Your Free Roofing Growth Plan</h3>
            <p className="mt-2 text-slate">Tell us a little about your business. We&apos;ll take it from there.</p>

            <ol className="mt-7 flex gap-5 border-b border-line text-sm whitespace-nowrap xl:gap-8 xl:text-[15px]" aria-label="Form progress">
              {steps.map((s, i) => (
                <li key={s.title} aria-current={i === step ? "step" : undefined} className={`relative pb-3 ${i === step ? "font-semibold after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-navy" : "text-slate max-sm:hidden"}`}>
                  {i < step && <Check className="mr-1.5 inline size-4" strokeWidth={2.75} aria-label="Done" />}
                  {s.title}
                </li>
              ))}
              <li aria-hidden className="ml-auto pb-3 text-slate tabular-nums">
                {step + 1} of {steps.length}
              </li>
            </ol>

            <form
              noValidate
              className="mt-8"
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
                    <label htmlFor="challenge" className="block text-[15px] font-semibold text-pretty">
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
                  <p className="mt-6 flex gap-3 rounded-ctl border border-ember bg-ember/10 p-4 text-[15px] leading-snug">
                    <CircleAlert className="mt-px size-5 shrink-0" aria-hidden />
                    {result.message}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                {step > 0 && (
                  <button type="button" disabled={isSubmitting} onClick={() => go(step - 1)} className="min-h-13 rounded-ctl border border-line px-6 font-semibold transition-colors hover:border-navy disabled:opacity-50">
                    Previous
                  </button>
                )}
                <button type="submit" disabled={isSubmitting} className="btn flex-1">
                  {step < LAST ? (
                    "Continue"
                  ) : isSubmitting ? (
                    <>
                      <LoaderCircle className="size-5 animate-spin" aria-hidden /> Sending
                    </>
                  ) : (
                    <>
                      Get My Free Growth Plan
                      <span className="arrow" aria-hidden>
                        →
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
            <p className="mt-6 text-sm leading-relaxed text-pretty text-slate">
              No obligation. No complicated process. Just a better understanding of how to turn more roofing inquiries into real opportunities.
            </p>
          </>
        )}
        </div>
      </div>
    </div>
  );
}

function firstBadStep(errors: FieldErrors<Draft>) {
  const i = steps.findIndex((s) => s.fields.some((f) => errors[f]));
  return i === -1 ? LAST : i;
}

const control_ =
  "block w-full rounded-ctl border border-[#8a95a6] bg-white px-3.5 text-base transition-[border-color,box-shadow] outline-none hover:border-navy focus:border-navy focus:shadow-[0_0_0_3px_rgb(232_117_50/0.35)] aria-invalid:border-[#b42318]";

type FieldProps = { name: Name; register: (name: Name) => UseFormRegisterReturn; errors: FieldErrors<Draft> };

function Field({ name, label, optional, register, errors, className = "", ...input }: FieldProps & { label: string; optional?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  const message = errors[name]?.message;
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-[15px] font-semibold">
        {label} {optional && <Optional />}
      </label>
      <input id={name} type="text" {...input} required={!optional} aria-invalid={Boolean(message)} aria-describedby={message ? `${name}-error` : undefined} {...register(name)} className={`${control_} mt-2 h-12`} />
      <FieldError id={`${name}-error`} message={message} />
    </div>
  );
}

function Choices({ name, legend, options, register, errors }: FieldProps & { legend: string; options: readonly string[] }) {
  const message = errors[name]?.message;
  return (
    <fieldset aria-describedby={message ? `${name}-error` : undefined}>
      <legend className="text-[15px] font-semibold text-pretty">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="flex min-h-11 cursor-pointer items-center rounded-ctl border border-[#8a95a6] px-3.5 text-[15px] transition-colors hover:border-navy has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:shadow-[0_0_0_3px_rgb(232_117_50/0.5)]"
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
    <p id={id} role="alert" className="mt-1.5 text-sm font-medium text-[#b42318]">
      {message}
    </p>
  ) : null;
}

const Optional = () => <span className="font-normal text-slate">(optional)</span>;

/** Fills in as the visitor types, so the request visibly becomes theirs. */
function PlanSheet({ control }: { control: Control<Draft, unknown, Lead> }) {
  const v = useWatch({ control });
  const rows = [
    ["Company", v.company],
    ["Service area", v.serviceArea],
    ["Leads from", v.leadSource],
    ["Monthly volume", v.leadVolume],
  ];
  return (
    <dl aria-hidden className="mt-12 max-w-md border-t border-white/20 text-[15px] max-lg:hidden">
      {rows.map(([k, value]) => (
        <div key={k} className="flex items-baseline gap-6 border-b border-white/20 py-3.5">
          <dt className="w-32 shrink-0 text-white/70">{k}</dt>
          <dd className="relative min-h-6 min-w-0 flex-1 truncate font-semibold">
            {value && (
              <m.span key={k === "Company" || k === "Service area" ? k : value} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="block truncate">
                {value}
              </m.span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
