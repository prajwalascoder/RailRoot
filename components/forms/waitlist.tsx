"use client";

import { CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { modules } from "@/config/modules";
import type { WaitlistInput } from "@/lib/waitlist";

const defaults: WaitlistInput = { email: "", role: "", company: "", module: "", consent: false, website: "" };
type Feedback = { tone: "success" | "error"; message: string };
const connectionError = "We couldn’t reach the waitlist. Please try again.";
const validate: Resolver<WaitlistInput> = async (...args) => {
  try {
    const [{ zodResolver }, { waitlistSchema }] = await Promise.all([
      import("@hookform/resolvers/zod"),
      import("@/lib/waitlist"),
    ]);
    return await zodResolver(waitlistSchema)(...args);
  } catch {
    return { values: {}, errors: { root: { type: "unavailable", message: "We couldn’t load form validation. Refresh the page and try again." } } };
  }
};

export function WaitlistForm() {
  const [feedback, setFeedback] = useState<Feedback>();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<WaitlistInput>({
    resolver: validate,
    defaultValues: defaults,
  });

  const submit = handleSubmit(async (values) => {
    setFeedback(undefined);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(10000),
      });
      const result: { message?: string } = await response.json();
      if (response.status === 201) {
        reset(defaults);
        setFeedback({ tone: "success", message: result.message ?? "You’re on the waitlist." });
      } else {
        setFeedback({ tone: "error", message: result.message ?? connectionError });
      }
    } catch {
      setFeedback({ tone: "error", message: connectionError });
    }
  }, () => setFeedback(undefined));

  return (
    <form className="waitlist-form" method="post" action="/api/waitlist" onSubmit={submit} noValidate>
      <h3>Join early access</h3>
      <noscript><p>Enable JavaScript to submit the waitlist form.</p></noscript>
      <div className="form-field">
        <label htmlFor="waitlist-email">Email address <span className="required-marker" aria-hidden="true">*</span></label>
        <input id="waitlist-email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "waitlist-email-error" : undefined} {...register("email")} />
        {errors.email && <p className="form-error" id="waitlist-email-error">{errors.email.message}</p>}
      </div>
      <div className="form-row">
        <div className="form-field"><label htmlFor="waitlist-role">Role <span>optional</span></label><input id="waitlist-role" autoComplete="organization-title" placeholder="e.g. Backend engineer" maxLength={100} aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? "waitlist-role-error" : undefined} {...register("role")} />{errors.role && <p className="form-error" id="waitlist-role-error">{errors.role.message}</p>}</div>
        <div className="form-field"><label htmlFor="waitlist-company">Company <span>optional</span></label><input id="waitlist-company" autoComplete="organization" placeholder="Company name" maxLength={100} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "waitlist-company-error" : undefined} {...register("company")} />{errors.company && <p className="form-error" id="waitlist-company-error">{errors.company.message}</p>}</div>
      </div>
      <div className="form-field">
        <label htmlFor="waitlist-module">Most interesting module <span>optional</span></label>
        <div className="form-select"><select id="waitlist-module" {...register("module")}><option value="">Select a module</option>{modules.map(({ id, fullTitle }) => <option key={id} value={id}>{fullTitle}</option>)}</select><ChevronDown size={16} /></div>
      </div>
      <div hidden><label htmlFor="waitlist-website">Website</label><input id="waitlist-website" tabIndex={-1} autoComplete="off" {...register("website")} /></div>
      <div className="form-consent">
        <input id="waitlist-consent" type="checkbox" required aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "waitlist-consent-error" : undefined} {...register("consent")} />
        <div><label htmlFor="waitlist-consent">I agree to receive Railroot early-access updates.</label> <a href="/privacy">Privacy Policy</a>{errors.consent && <p className="form-error" id="waitlist-consent-error">{errors.consent.message}</p>}</div>
      </div>
      {errors.root?.message && <p className="form-error" role="alert">{errors.root.message}</p>}
      <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Joining…" : "Join the Waitlist"}</button>
      <div role="status" className={feedback ? `form-feedback ${feedback.tone}-text` : undefined}>{feedback && <>{feedback.tone === "success" && <CheckCircle2 size={18} />}{feedback.message}</>}</div>
    </form>
  );
}
