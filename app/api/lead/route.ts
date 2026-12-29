import { NextResponse, type NextRequest } from "next/server";
import { type Lead, submissionSchema } from "@/lib/lead";

const MAX_BODY = 10_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

// ponytail: per-instance memory. Move both maps to Redis/KV if the site runs on many instances or sees real abuse.
const attempts = new Map<string, number[]>();
const delivered = new Map<string, number>();

function rateLimited(ip: string, now: number) {
  for (const [key, times] of attempts) if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key);
  for (const [key, time] of delivered) if (now - time > WINDOW_MS) delivered.delete(key);
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  attempts.set(ip, [...recent, now]);
  return false;
}

const fail = (status: number, error: string, extra?: object) => NextResponse.json({ ok: false, error, ...extra }, { status });

/**
 * CRM / webhook integration point.
 * Posts the validated lead as JSON to LEAD_WEBHOOK_URL. If a CRM needs a different shape, change `body` here.
 */
async function deliver(lead: Lead, submissionId: string, webhook: string) {
  const secret = process.env.LEAD_WEBHOOK_SECRET;
  const res = await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": submissionId,
      ...(secret && { Authorization: `Bearer ${secret}` }),
    },
    body: JSON.stringify({ submissionId, submittedAt: new Date().toISOString(), source: "website-growth-plan", ...lead }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host"))) {
    return fail(403, "This request was blocked.");
  }
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Unsupported request.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return fail(413, "That request is too large.");

  let json: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return fail(413, "That request is too large.");
    json = JSON.parse(raw);
  } catch {
    return fail(400, "We couldn't read that request.");
  }

  const parsed = submissionSchema.safeParse(json);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return fail(422, "Please check your answers and try again.", { fields });
  }

  const { submissionId, fax: _fax, elapsed: _elapsed, ...lead } = parsed.data;
  void _fax;
  void _elapsed;

  const now = Date.now();
  if (delivered.has(submissionId)) return NextResponse.json({ ok: true, delivered: true });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip, now)) return fail(429, "Too many attempts. Please wait a few minutes and try again.");

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "development") {
      console.info("[lead] Development mode, not delivered. Set LEAD_WEBHOOK_URL to deliver.", lead);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[lead] LEAD_WEBHOOK_URL is not set. Lead rejected.");
    return fail(503, "We can't receive requests right now. Your answers are still here, so please try again later.");
  }

  try {
    await deliver(lead, submissionId, webhook);
  } catch (err) {
    console.error("[lead] Delivery failed:", err instanceof Error ? err.message : err);
    return fail(502, "Your request didn't go through. Your answers are still here, so please try again.");
  }
  delivered.set(submissionId, now);
  return NextResponse.json({ ok: true, delivered: true });
}
