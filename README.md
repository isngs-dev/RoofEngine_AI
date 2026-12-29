# Roof Engine AI website

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, React Hook Form and Zod.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm test
```

## Before launch

1. Copy `.env.example` to `.env.local` (or set the same variables on your host). `NEXT_PUBLIC_*` values are read at build time, so rebuild after changing them.
2. Set `NEXT_PUBLIC_SITE_URL` to the live address. Canonical URLs, the sitemap and social cards depend on it.
3. Set `LEAD_WEBHOOK_URL`, then send a test lead.
4. The logos are `public/isn-logo.png` and `public/roof-engine-mark.png` (set in `lib/site.ts`); the favicons are `app/icon.png` and `app/apple-icon.png`.
5. Replace the placeholder text in `app/privacy-policy/page.tsx` and `app/terms-and-conditions/page.tsx`, remove their `robots` setting and add them to `app/sitemap.ts`.

## Leads

The form posts to `app/api/lead/route.ts`, which validates the data again and forwards it to `LEAD_WEBHOOK_URL`:

```json
{
  "submissionId": "uuid, the same across retries",
  "submittedAt": "ISO date",
  "source": "website-growth-plan",
  "fullName": "", "company": "", "email": "", "phone": "+16155550134", "website": "",
  "serviceArea": "", "leadSource": "", "leadVolume": "", "challenge": ""
}
```

If a CRM needs a different shape, change `body` in `deliver()`. Any non-2xx reply is treated as a failure and shown to the visitor.

| `LEAD_WEBHOOK_URL` | Development | Production |
| --- | --- | --- |
| Set | Delivered | Delivered |
| Not set | Printed to the terminal, form says it was a test | Form shows an error, nothing is lost silently |

Spam protection: a hidden field, a minimum fill time, a same-origin check, a body size limit and 5 attempts per 10 minutes per IP. The rate limit is held in memory per server instance and trusts the host's `x-forwarded-for` header.

## Tracking

Tags load only when their ID is set. Events: `cta_click`, `form_start`, `form_step_complete`, `form_submit_success`, `form_submit_error`, `faq_toggle`. The Google Ads conversion and Meta `Lead` fire only after the server confirms delivery. No personal data is sent. If Tag Manager handles a tag, leave that tag's own ID blank.
