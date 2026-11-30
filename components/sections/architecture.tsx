"use client";

import { Activity, Box, Cable, Layers3, Server, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { useState } from "react";
import { modules } from "@/config/modules";
import { SectionHeading } from "@/components/ui/section-heading";

const application = { id: "application", title: "Customer application", icon: Terminal, description: "Connect existing applications through REST APIs and event-driven integrations." };
const gateway = { id: "gateway", title: "Railroot API gateway", icon: ShieldCheck, description: "A planned entry point for authenticated requests, webhook ingress and API routing." };
const shared = { id: "shared", title: "Shared infrastructure services", icon: Layers3, description: "Workspaces, permissions and common service APIs give teams a shared operational model." };
const layers = [
  { id: "workers", title: "Workers & event processing", icon: Server, description: "Workers are designed to execute asynchronous tasks, handle retries and process events." },
  { id: "observability", title: "Observability layer", icon: Activity, description: "Correlate logs, metrics and distributed traces across the platform." },
  { id: "ai-layer", title: "AI intelligence layer", icon: Sparkles, description: "A planned premium layer for incident investigation and recommendations based on operational evidence." },
];

type ArchitectureNode = { id: string; title: string; icon: typeof Box; description: string };

export function Architecture() {
  const [selected, setSelected] = useState<ArchitectureNode>(gateway);
  const node = ({ id, title, icon: Icon, description }: ArchitectureNode) => (
    <button type="button" key={id} className="architecture-node" aria-pressed={selected.id === id} onClick={() => setSelected({ id, title, icon: Icon, description })}><Icon size={18} aria-hidden="true" />{title}</button>
  );

  return (
    <section id="architecture" className="section architecture-section" aria-labelledby="architecture-title">
      <div className="shell">
        <SectionHeading id="architecture-title" label="PLATFORM ARCHITECTURE" title="Designed for reliability. Built to fit your stack." description="A planned architecture for existing applications, REST APIs and event-driven systems. Select a layer to see how it fits." />
        <div className="architecture">
          <div className="architecture-map" role="group" aria-label="Architecture layers">
            {node(application)}<span className="architecture-link" aria-hidden="true" />
            {node(gateway)}<span className="architecture-link" aria-hidden="true" />
            {node(shared)}<span className="architecture-link" aria-hidden="true" />
            <div className="architecture-modules">{modules.map((module) => node(module))}</div>
            <span className="architecture-link" aria-hidden="true" />
            <div className="architecture-layers">{layers.map(node)}</div>
          </div>
          <div className="architecture-details" aria-live="polite"><div className="feature-icon"><selected.icon size={21} aria-hidden="true" /></div><div><h3>{selected.title}</h3><p>{selected.description}</p></div></div>
        </div>
        <ul className="architecture-fit" aria-label="Planned deployment and integration options"><li><Cable size={17} /> REST and event-driven</li><li><Box size={17} /> Containerized deployments</li><li><Server size={17} /> Self-hosted or cloud</li></ul>
      </div>
    </section>
  );
}
