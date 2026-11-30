import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { Pool } from "pg";
import { privacyVersion, type WaitlistInput } from "./waitlist";

let pool: Pool | undefined;

export function getStorage() {
  const connectionString = process.env.DATABASE_URL;
  const secret = process.env.WAITLIST_RATE_LIMIT_SECRET;
  if (!connectionString || !secret || secret.length < 32) return undefined;
  if (!pool) {
    pool = new Pool({ connectionString, max: 3, connectionTimeoutMillis: 4000, idleTimeoutMillis: 10000, statement_timeout: 5000, allowExitOnIdle: true });
    pool.on("error", () => console.error("Railroot waitlist: idle database connection failed."));
  }
  return { pool, secret };
}

export async function consumeAttempt(storage: NonNullable<ReturnType<typeof getStorage>>, request: Request) {
  const forwarded = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() : undefined;
  const address = forwarded && isIP(forwarded) ? forwarded : "shared";
  const key = createHmac("sha256", storage.secret).update(address).digest("hex");
  const result = await storage.pool.query<{ retry_after: number }>(`
    WITH expired AS (
      DELETE FROM waitlist_rate_limits WHERE window_start < NOW() - INTERVAL '1 day'
    ), attempt AS (
      INSERT INTO waitlist_rate_limits (client_key, window_start, attempts)
      VALUES ($1, date_bin(INTERVAL '15 minutes', NOW(), TIMESTAMPTZ '2000-01-01 UTC'), 1)
      ON CONFLICT (client_key, window_start) DO UPDATE
        SET attempts = waitlist_rate_limits.attempts + 1
        WHERE waitlist_rate_limits.attempts < 5
      RETURNING 1
    )
    SELECT CASE WHEN EXISTS (SELECT 1 FROM attempt) THEN 0
      ELSE CEIL(EXTRACT(EPOCH FROM date_bin(INTERVAL '15 minutes', NOW(), TIMESTAMPTZ '2000-01-01 UTC') + INTERVAL '15 minutes' - NOW()))::integer
      END AS retry_after
  `, [key]);
  return result.rows[0].retry_after;
}

export async function insertRegistration(storage: NonNullable<ReturnType<typeof getStorage>>, input: WaitlistInput) {
  const result = await storage.pool.query(`
    INSERT INTO waitlist_registrations (email, role, company, module, consent_version)
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT (email) DO NOTHING
  `, [input.email, input.role || null, input.company || null, input.module || null, privacyVersion]);
  return result.rowCount === 1;
}
