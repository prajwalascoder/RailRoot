import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Railroot uses early-access registrations and protects the waitlist.",
  ...(site.origin && { alternates: { canonical: "/privacy" } }),
};

export default function Privacy() {
  return <main className="shell legal-page" id="main-content">
    <p className="eyebrow"><span /> RAILROOT</p>
    <h1>Privacy Policy</h1>
    <p>This notice covers the Railroot pre-launch website and early-access waitlist.</p>
    <h2>Information you provide</h2>
    <p>When you join the waitlist, we collect your email address and record your consent. If you choose to share your role, company or module of interest, we save those details with your registration.</p>
    <h2>How we use the waitlist</h2>
    <p>We use registrations to manage early access, contact you with Railroot updates and understand which planned services interest developers. Hosting and database providers process data to operate the site. When waitlist alerts are enabled, our email provider processes registration details to notify Railroot of new signups.</p>
    <h2>Abuse prevention and preferences</h2>
    <p>We use a keyed hash of the request address, when available, to limit repeated submissions. Rate-limit records are eligible for deletion after one day and are cleared as new attempts arrive. Your browser stores your theme preference locally.</p>
    <h2>Retention and your choices</h2>
    <p>We keep registrations while we run the early-access program and send updates you’ve agreed to receive. You may withdraw consent and request removal from the waitlist{site.contact ? <> by emailing <a href={`mailto:${site.contact}`}>{site.contact}</a></> : " by replying to a Railroot early-access update"}.</p>
  </main>;
}
