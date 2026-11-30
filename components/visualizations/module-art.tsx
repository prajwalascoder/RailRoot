"use client";

import { Check, Circle, Database, GitBranch, Play, Send, Webhook } from "lucide-react";
import { useState } from "react";
import type { ModuleId } from "@/config/modules";

const samples: Record<ModuleId, { action: string; result: string }> = {
  webhooks: { action: "Replay sample", result: "The simulated payment.retry event has been replayed." },
  jobs: { action: "Run sample job", result: "The simulated generate-invoice job has completed." },
  queues: { action: "Process sample queue", result: "The simulated worker processed 8 messages." },
  notifications: { action: "Send sample", result: "Sample notifications were marked delivered across three channels." },
  "api-testing": { action: "Run sample checks", result: "All three simulated API contract checks passed." },
  backups: { action: "Verify sample restore", result: "The simulated billing database restore was verified." },
};

function Example({ id, played }: { id: ModuleId; played: boolean }) {
  switch (id) {
    case "webhooks":
      return <div className="module-art art-events">
        <div><Webhook size={13} /><span>invoice.paid</span><code>200</code></div>
        <div><Webhook size={13} /><span>order.created</span><code>200</code></div>
        <div><Webhook size={13} /><span>payment.retry</span><code className={played ? "success-text" : "warning-text"}>{played ? "Replayed" : "Retry"}</code></div>
      </div>;
    case "jobs":
      return <div className="module-art art-jobs">
        <div><span>generate-invoice</span><span>08:00</span></div>
        <div className="job-track"><i /><i /><i /><i /><i /><i /><i /></div>
        <div><span>Queued</span><span className={played ? "success-text" : undefined}>{played ? "Completed" : "Ready"}</span></div>
      </div>;
    case "queues":
      return <div className="module-art art-queue"><span>billing.events</span><div>
        {[28, 36, 27, 45, 38, 53, 39, 49, 33, 41, 56, 44, 48, 32, 36, 24].map((height, index) => <i key={index} style={{ height }} />)}
      </div><span>{played ? "8 messages processed" : "Worker throughput"}</span></div>;
    case "notifications":
      return <div className="module-art art-notify">
        <span className="art-node"><Send size={17} /></span><i />
        <div>{["Email", "SMS", "Push"].map((channel) => <span key={channel}>{channel}{played ? <Check size={13} /> : <Circle className="pending-icon" size={9} />}</span>)}</div>
      </div>;
    case "api-testing":
      return <div className="module-art art-events">
        <div><GitBranch size={13} /><span>GET /v1/orders</span><code>200</code></div>
        <div><GitBranch size={13} /><span>POST /v1/orders</span><code>201</code></div>
        <div><Check size={13} /><span>Contract validation</span><code className={played ? undefined : "accent-text"}>{played ? "Pass" : "Ready"}</code></div>
      </div>;
    case "backups":
      return <div className="module-art art-backup"><Database size={25} /><div><span>billing-db</span><small>Restore check</small></div><span className={`verified ${played ? "success-text" : "accent-text"}`}><Circle size={7} fill="currentColor" /> {played ? "Verified" : "Ready"}</span></div>;
  }
}

export function ModuleArt({ id }: { id: ModuleId }) {
  const [played, setPlayed] = useState(false);
  const { action, result } = samples[id];
  return (
    <div className={`module-example ${played ? "example-played" : ""}`}>
      <div aria-hidden="true"><Example id={id} played={played} /></div>
      <button type="button" onClick={() => setPlayed(!played)} aria-label={played ? `Reset sample: ${action}` : action}>
        {played ? <Check size={13} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
        {played ? "Reset sample" : action}
      </button>
      <span className="sr-only" role="status">{played ? result : ""}</span>
    </div>
  );
}
