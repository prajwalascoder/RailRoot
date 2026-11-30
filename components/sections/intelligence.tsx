"use client";

import { Activity, AlertTriangle, ChartNoAxesCombined, FileText, GitCommitHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";

const evidence = [
  { title: "Delivery failures increased", time: "14:24 UTC", value: "HTTP 503", icon: AlertTriangle, detail: "billing-api · POST /billing-events · 503 Service Unavailable · 42 sample failures in 8 minutes" },
  { title: "Queue backlog detected", time: "14:26 UTC", value: "24 → 128 pending", icon: ChartNoAxesCombined, detail: "billing.events · queue depth rose from 24 to 128 pending messages while retry volume increased." },
  { title: "Recent deployment", time: "14:22 UTC", value: "billing-api v1.18", icon: GitCommitHorizontal, detail: "billing-api v1.18 finished deploying two minutes before the first failure. The timing is consistent with a regression." },
];

const prompts = [
  { question: "What changed?", answer: "Billing API v1.18 deployed at 14:22 UTC. Two minutes later the API began returning HTTP 503 responses, followed by a rise in retry traffic and queue depth." },
  { question: "What should I check?", answer: "Compare error traces from v1.17 and v1.18. Check upstream dependency health and connection pool saturation, then review the deployment diff." },
  { question: "How confident are you?", answer: "Moderate. The deployment timing and 503 responses support a regression hypothesis. The traces still need to rule out a coincident upstream outage." },
];

export function Intelligence() {
  const [selected, setSelected] = useState(0);
  const [prompt, setPrompt] = useState(0);

  return (
    <section id="intelligence" className="section intelligence-section" aria-labelledby="intelligence-title">
      <div className="shell">
        <SectionHeading id="intelligence-title" label="RAILROOT INTELLIGENCE" title={<>Infrastructure that<br className="desktop-break" /> understands itself.</>} description="Go beyond dashboards. Understand failures, investigate incidents and discover actionable insights across your infrastructure." />
        <div className="incident">
          <div className="incident-top"><span><Sparkles size={17} /> Incident investigation</span><span className="preview-badge">Planned premium concept · Simulated</span></div>
          <div className="incident-grid">
            <div className="incident-main">
              <div className="incident-status"><Activity size={14} /> EXAMPLE INCIDENT</div>
              <h3>Billing delivery failures</h3>
              <p>Webhook failures and queue depth increased after a billing API deployment.</p>
              <div className="evidence"><h4>Supporting evidence</h4>
                {evidence.map(({ title, time, value, icon: Icon }, index) => (
                  <button type="button" key={title} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                    <Icon size={17} /><span><b>{title}</b><small>{time}</small></span><code>{value}</code>
                  </button>
                ))}
                <div className="evidence-detail" aria-live="polite"><FileText size={15} /><span>{evidence[selected].detail}</span></div>
              </div>
            </div>
            <div className="copilot">
              <div className="copilot-title"><Sparkles size={18} /><h3>Investigation copilot</h3></div>
              <div className="root-cause"><div><h4>Probable root cause</h4><span>Moderate confidence</span></div><p>A regression in billing-api v1.18 may be returning HTTP 503 and triggering webhook retries.</p></div>
              <div className="next-steps"><h4>Recommended next steps</h4><p>Review the deployment diff, compare error traces and verify dependency health before deciding how to recover.</p></div>
              <div className="copilot-thread" aria-live="polite"><p className="copilot-question">{prompts[prompt].question}</p><p>{prompts[prompt].answer}</p></div>
              <div className="copilot-prompts" role="group" aria-label="Example copilot prompts">
                {prompts.map(({ question }, index) => <button key={question} type="button" aria-pressed={prompt === index} onClick={() => setPrompt(index)}>{question}</button>)}
              </div>
            </div>
          </div>
        </div>
        <p className="incident-note">The concept also explores anomaly detection, API test generation, optimization, recovery recommendations and engineering reports. Engineers review the evidence and approve any production changes.</p>
      </div>
    </section>
  );
}
