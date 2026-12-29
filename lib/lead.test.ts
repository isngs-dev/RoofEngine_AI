import assert from "node:assert/strict";
import { test } from "node:test";
import { leadSchema, submissionSchema } from "./lead.ts";

const valid = {
  fullName: " Sam Test ",
  company: "Test Roofing",
  email: "sam@example.com",
  phone: "(615) 555-0134",
  website: "",
  serviceArea: "Nashville, TN",
  leadSource: "Referrals",
  leadVolume: "1–10 leads",
  challenge: "",
};
const ok = (patch: object) => leadSchema.safeParse({ ...valid, ...patch });

test("normalizes a valid lead", () => {
  const lead = leadSchema.parse({ ...valid, website: "example.com" });
  assert.equal(lead.fullName, "Sam Test");
  assert.equal(lead.phone, "+16155550134");
  assert.equal(lead.website, "https://example.com");
  assert.equal(leadSchema.parse({ ...valid, phone: "+1 615-555-0134" }).phone, "+16155550134");
});

test("rejects bad input", () => {
  for (const patch of [
    { fullName: "  " },
    { email: "sam@" },
    { phone: "555-0134" },
    { phone: "" },
    { website: "javascript:alert(1)" },
    { website: "not a site" },
    { leadSource: "" },
    { leadVolume: "a million" },
    { challenge: "x".repeat(1501) },
  ])
    assert.equal(ok(patch).success, false, JSON.stringify(patch).slice(0, 60));
});

test("rejects bot signals", () => {
  const post = { ...valid, submissionId: crypto.randomUUID(), fax: "", elapsed: 9000 };
  assert.equal(submissionSchema.safeParse(post).success, true);
  assert.equal(submissionSchema.safeParse({ ...post, fax: "1" }).success, false);
  assert.equal(submissionSchema.safeParse({ ...post, elapsed: 50 }).success, false);
});
