import "server-only";
import { modules } from "@/config/modules";
import type { WaitlistInput } from "@/lib/waitlist";

export async function notifyWaitlistOwner(registration: WaitlistInput) {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const recipient = process.env.WAITLIST_NOTIFICATION_EMAIL?.trim();
  const sender = process.env.WAITLIST_NOTIFICATION_FROM?.trim() || recipient;
  if (!apiKey || !recipient || !sender) return;

  const moduleTitle = modules.find(({ id }) => id === registration.module)?.fullTitle;
  const textContent = [
    "A new signup was saved to the Railroot waitlist.",
    "",
    `Email: ${registration.email}`,
    `Role: ${registration.role?.replace(/\s+/g, " ") || "Not provided"}`,
    `Company: ${registration.company?.replace(/\s+/g, " ") || "Not provided"}`,
    `Module of interest: ${moduleTitle || "Not provided"}`,
  ].join("\n");
  const escaped = textContent.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: "Railroot Waitlist", email: sender },
        to: [{ email: recipient }],
        subject: "New Railroot waitlist signup",
        textContent,
        htmlContent: `<!doctype html><html><body><pre>${escaped}</pre></body></html>`,
      }),
      signal: AbortSignal.timeout(5000),
      redirect: "error",
    });
    if (!response.ok) console.error("Railroot waitlist: email provider rejected the notification.", response.status);
    await response.body?.cancel().catch(() => undefined);
  } catch {
    console.error("Railroot waitlist: could not reach the email provider.");
  }
}
