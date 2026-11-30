import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for the Railroot pre-launch website, demonstrations and early-access waitlist.",
  ...(site.origin && { alternates: { canonical: "/terms" } }),
};

export default function Terms() {
  return <main className="shell legal-page" id="main-content">
    <p className="eyebrow"><span /> RAILROOT</p>
    <h1>Terms</h1>
    <p>These terms cover use of Railroot’s pre-launch website, interactive previews and early-access waitlist.</p>
    <h2>Pre-launch previews</h2>
    <p>Railroot is under active development. The roadmap describes planned work and can change. Dashboard metrics, incident evidence and copilot responses use simulated examples. The SDK examples illustrate proposed APIs.</p>
    <h2>Early access</h2>
    <p>Joining the waitlist registers your interest and gives Railroot permission to send early-access updates. Access depends on the availability of the program.</p>
    <h2>Acceptable use</h2>
    <p>Provide information you are authorized to share. Use the form for your own registration and respect the limits that protect availability for other visitors.</p>
    {site.contact && <><h2>Contact</h2><p>For questions about the pre-launch website, email <a href={`mailto:${site.contact}`}>{site.contact}</a>.</p></>}
  </main>;
}
