import { z } from "zod";

export const LEAD_SOURCES = [
  "Google Ads",
  "Facebook / Instagram Ads",
  "Organic Google Search",
  "Referrals",
  "Lead Generation Platforms",
  "Multiple Sources",
  "Other",
] as const;

export const LEAD_VOLUMES = ["1–10 leads", "10–30 leads", "30–50 leads", "50+ leads"] as const;

const text = (max: number, message: string) => z.string().trim().min(1, message).max(max, "Please shorten this answer.");

/** Validates a US number and returns it as +1XXXXXXXXXX. */
const phone = z
  .string()
  .trim()
  .min(1, "Enter your phone number.")
  .max(40, "Enter a 10-digit US phone number.")
  .transform((v) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""))
  .refine((d) => /^[2-9]\d{2}[2-9]\d{6}$/.test(d), "Enter a 10-digit US phone number.")
  .transform((d) => `+1${d}`);

/** Accepts "example.com" as well as full URLs. Returns "" when left blank. */
const website = z
  .string()
  .trim()
  .max(300, "Please shorten this address.")
  .transform((v) => (v && !/^[a-z][a-z\d+.-]*:/i.test(v) ? `https://${v}` : v))
  .refine((v) => {
    if (!v) return true;
    try {
      const u = new URL(v);
      return /^https?:$/.test(u.protocol) && /^[^.]+(\.[^.]+)+$/.test(u.hostname);
    } catch {
      return false;
    }
  }, "Enter a valid website, like yourcompany.com.");

export const leadSchema = z.object({
  fullName: text(100, "Enter your full name."),
  company: text(150, "Enter your roofing company name."),
  email: z.string().trim().min(1, "Enter your business email.").max(254, "Please shorten this address.").pipe(z.email("Enter a valid email address.")),
  phone,
  website,
  serviceArea: text(200, "Enter the city, state or area you serve."),
  leadSource: z.enum(LEAD_SOURCES, "Choose how you currently get leads."),
  leadVolume: z.enum(LEAD_VOLUMES, "Choose your approximate monthly leads."),
  challenge: z.string().trim().max(1500, "Please keep this under 1,500 characters."),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** What the browser posts: the lead, an id that stays the same across retries, and spam signals. */
export const submissionSchema = leadSchema.extend({
  submissionId: z.uuid(),
  /** Honeypot. Hidden from people, so any value means a bot. */
  fax: z.literal(""),
  /** Milliseconds between the form loading and being submitted. */
  elapsed: z.number().min(2000),
});
