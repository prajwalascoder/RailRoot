import { Activity, Code2, GitFork, Server } from "lucide-react";
import { Network } from "@/components/visualizations/network";

const attributes = [
  { icon: GitFork, label: "Open-source core" },
  { icon: Server, label: "Self-hosted or managed cloud" },
  { icon: Code2, label: "Developer-first" },
  { icon: Activity, label: "Intelligent operations" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="launch-status"><span className="status-dot" /> Launching Soon <span className="status-separator">·</span> Under Active Development</p>
            <h1 id="hero-title">Reliability<br />runs <span>deep.</span></h1>
            <p className="hero-subtitle">One infrastructure platform.<br className="desktop-break" /> Everything behind your application.</p>
            <p className="hero-description">Railroot brings webhooks, background jobs, queues, notifications, API testing and database backups together in one open-source infrastructure platform, with intelligent observability and AI-powered insights.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#early-access">Join the Waitlist</a>
              <a className="button button-secondary" href="#platform">Explore the Platform</a>
            </div>
          </div>
          <Network />
        </div>
        <ul className="hero-attributes" aria-label="Platform attributes">
          {attributes.map(({ label, icon: Icon }) => <li key={label}><Icon size={18} aria-hidden="true" />{label}</li>)}
        </ul>
      </div>
    </section>
  );
}
