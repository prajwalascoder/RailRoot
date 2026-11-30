import { after } from "next/server";
import { waitlistSchema } from "@/lib/waitlist";
import { consumeAttempt, getStorage, insertRegistration } from "@/lib/waitlist-db";
import { notifyWaitlistOwner } from "@/lib/waitlist-email";

export const runtime = "nodejs";

const payloadLimit = 4096;
const unavailable = "Early-access signup is temporarily unavailable. Please try again later.";

function reply(status: number, message: string, extra: Record<string, string> = {}) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store", ...extra } });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return { status: 400 };
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > payloadLimit) {
        await reader.cancel();
        return { status: 413 };
      }
      chunks.push(value);
    }
    const data: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return { status: 200, data };
  } catch {
    return { status: 400 };
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const address = new URL(request.url);
  const onVercel = process.env.VERCEL === "1";
  const host = (onVercel && request.headers.get("x-forwarded-host")) || request.headers.get("host") || address.host;
  const expectedOrigin = `${onVercel ? "https:" : address.protocol}//${host}`;
  if (origin && origin !== expectedOrigin) return reply(403, "Submit the form from the Railroot website.");
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return reply(415, "Submit the form as JSON.");
  if (Number(request.headers.get("content-length")) > payloadLimit) return reply(413, "The submission is too large.");

  const body = await readBody(request);
  if (body.status === 413) return reply(413, "The submission is too large.");
  const parsed = waitlistSchema.safeParse(body.data);
  if (!parsed.success) return reply(400, "Check your email, consent and optional field values.");

  try {
    const storage = getStorage();
    if (!storage) return reply(503, unavailable);
    const retryAfter = await consumeAttempt(storage, request);
    if (retryAfter) return reply(429, "Too many attempts. Please try again in a few minutes.", { "Retry-After": String(retryAfter) });
    const inserted = await insertRegistration(storage, parsed.data);
    if (!inserted) return reply(409, "This email is already on the waitlist.");
  } catch {
    console.error("Railroot waitlist: database operation failed.");
    return reply(503, unavailable);
  }

  after(() => notifyWaitlistOwner(parsed.data));
  return reply(201, "You’re on the waitlist. We’ll send early-access updates to your email.");
}
