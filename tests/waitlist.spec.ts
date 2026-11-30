import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { Client } from "pg";

const url = "http://127.0.0.1:3101";
const database = process.env.TEST_DATABASE_URL;

test("waitlist persists normalized data, prevents concurrent duplicates and limits requests", async ({ page, request }) => {
  test.skip(!database, "Run with TEST_DATABASE_URL pointing to a migrated disposable PostgreSQL database.");
  const email = `E2E-${randomUUID()}@example.com`;
  const normalized = email.toLowerCase();
  const client = new Client({ connectionString: database });
  await client.connect();
  try {
    await page.goto(`${url}/#early-access`);
    const form = page.locator("form");
    await form.getByLabel("Email address").fill(email);
    await form.getByLabel("Role").fill("Engineer");
    await form.getByLabel("Company").fill("Example");
    await form.getByLabel("Most interesting module").selectOption("queues");
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: "Join the Waitlist" }).click();
    await expect(form.getByRole("status")).toHaveText(/You’re on the waitlist/);

    const duplicate = await request.post(`${url}/api/waitlist`, { data: { email: `  ${normalized}  `, consent: true } });
    expect(duplicate.status()).toBe(409);
    const rows = await client.query("SELECT email, role, company, module, consent_version FROM waitlist_registrations WHERE email = $1", [normalized]);
    expect(rows.rows).toEqual([{ email: normalized, role: "Engineer", company: "Example", module: "queues", consent_version: "prelaunch-v1" }]);

    const honeypot = await request.post(`${url}/api/waitlist`, { data: { email, consent: true, website: "bot" } });
    const denied = await request.post(`${url}/api/waitlist`, { headers: { Origin: "https://example.com" }, data: { email, consent: true } });
    const noConsent = await request.post(`${url}/api/waitlist`, { data: { email, consent: false } });
    expect([honeypot.status(), denied.status(), noConsent.status()]).toEqual([400, 403, 400]);

    const concurrentEmail = `race-${normalized}`;
    try {
      const concurrent = await Promise.all([1, 2].map(() => request.post(`${url}/api/waitlist`, { data: { email: concurrentEmail, consent: true } })));
      expect(concurrent.map((response) => response.status()).sort()).toEqual([201, 409]);
      expect((await request.post(`${url}/api/waitlist`, { data: { email, consent: true } })).status()).toBe(409);
      const limited = await request.post(`${url}/api/waitlist`, { data: { email, consent: true } });
      expect(limited.status()).toBe(429);
      expect(Number(limited.headers()["retry-after"])).toBeGreaterThan(0);
    } finally {
      await client.query("DELETE FROM waitlist_registrations WHERE email = $1", [concurrentEmail]);
    }
  } finally {
    await client.query("DELETE FROM waitlist_registrations WHERE email = $1", [normalized]);
    await client.end();
  }
});
