"use client";

import dynamic from "next/dynamic";
import { Activity, ChevronDown, Circle, LayoutDashboard, PanelLeft, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/layout/brand";
import { demo, type DemoId } from "@/config/demo";
import { modules } from "@/config/modules";

const Throughput = dynamic(() => import("./throughput"), { ssr: false });
const views = [
  { id: "overview", title: "Overview", icon: LayoutDashboard },
  ...modules,
  { id: "observability", title: "Observability", icon: Activity },
  { id: "ai", title: "AI Intelligence", icon: Sparkles },
] as const;
const errors = [{ label: "Timeout", value: 46 }, { label: "Upstream 5xx", value: 34 }, { label: "Validation", value: 20 }];

export function Dashboard() {
  const [view, setView] = useState<DemoId>("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [range, setRange] = useState<"24h" | "12h">("24h");
  const [chartReady, setChartReady] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const content = demo[view];

  useEffect(() => {
    const node = chartRef.current;
    if (!node || chartReady) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setChartReady(true); observer.disconnect(); }
    }, { rootMargin: "180px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [view, chartReady]);

  return (
    <div className="dashboard" aria-label="Interactive Railroot dashboard">
      <div className="dashboard-windowbar"><div className="window-dots" aria-hidden="true"><i /><i /><i /></div><p><span className="status-dot" /> Interactive Demo · Simulated Data</p></div>
      <div className={`dashboard-grid ${collapsed ? "dashboard-collapsed" : ""}`}>
        <aside className="dashboard-sidebar">
          <div className="dashboard-workspace"><Brand symbol /><div><strong>Railroot</strong><span>Demo workspace</span></div></div>
          <p className="dashboard-nav-label">WORKSPACE</p>
          <div className="dashboard-nav" role="group" aria-label="Dashboard views">
            {views.map(({ id, title, icon: Icon }) => <button key={id} type="button" aria-label={title} aria-pressed={view === id} title={title} onClick={() => setView(id)}><Icon size={16} aria-hidden="true" /><span>{title}</span></button>)}
          </div>
        </aside>
        <div className="dashboard-content" id="dashboard-content">
          <div className="dashboard-top"><button type="button" className="icon-button sidebar-toggle" aria-label={collapsed ? "Expand dashboard sidebar" : "Collapse dashboard sidebar"} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}><PanelLeft size={17} /></button><span>Workspace <i>/</i> {content.title}</span></div>
          <div className="dashboard-mobile-top">
            <label htmlFor="dashboard-view">Demo view</label>
            <div className="form-select">
              <select id="dashboard-view" value={view} onChange={(event) => {
                const selected = views.find(({ id }) => id === event.target.value);
                if (selected) setView(selected.id);
              }}>
                {views.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
          </div>
          <div className="dashboard-body">
            <div aria-live="polite" aria-atomic="true"><h3>{content.title}</h3><p className="dashboard-description">{content.description}</p></div>
            <div className="dashboard-metrics">
              {content.metrics.map(({ label, value }) => <div className="metric-card" key={label}><span>{label}</span><strong>{value}</strong><small>Simulated</small></div>)}
            </div>
            {view === "overview" && <div className="dashboard-chart-row">
              <div className="dashboard-panel">
                <div className="dashboard-panel-head"><h4>Event throughput</h4><label className="chart-select"><span className="sr-only">Throughput time range</span><select value={range} onChange={(event) => setRange(event.target.value === "12h" ? "12h" : "24h")}><option value="24h">Last 24 hours</option><option value="12h">Last 12 hours</option></select><ChevronDown size={12} /></label></div>
                <div className="throughput" ref={chartRef} role="group" aria-label="Simulated events and retries by hour">{chartReady && <Throughput range={range} />}</div>
                <div className="chart-legend"><span><i /> Events</span><span><i /> Retries</span></div>
              </div>
              <div className="dashboard-panel dashboard-health">
                <h4>System health</h4>
                <div className="health-list">{[["API gateway", "Operational"], ["Workers", "Operational"], ["Billing upstream", "Degraded"]].map(([label, status]) => <div key={label}><span>{label}</span><span className={status === "Degraded" ? "warning-text" : "success-text"}><Circle size={7} fill="currentColor" />{status}</span></div>)}</div>
                <h4>Error distribution</h4>
                <div className="error-bars">{errors.map(({ label, value }) => <div key={label}><span>{label}</span><span>{value}%</span><span className="error-track"><i style={{ width: `${value}%` }} /></span></div>)}</div>
              </div>
            </div>}
            <div className="dashboard-panel activity-panel">
              <h4>{view === "overview" ? "Recent activity" : `Recent ${view === "ai" ? "investigations" : "activity"}`}</h4>
              <div className="activity-scroll" tabIndex={0} role="region" aria-label="Recent activity table">
                <table role="table">
                  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Event</th><th scope="col" role="columnheader">Source</th><th scope="col" role="columnheader">Status</th><th scope="col" role="columnheader">Time (UTC)</th></tr></thead>
                  <tbody role="rowgroup">{content.activity.map((row) => (
                    <tr key={row.name} role="row">
                      <td role="cell">{row.name}</td>
                      <td role="cell">{row.source}</td>
                      <td role="cell"><span className={`demo-status ${row.tone}-text`}><Circle size={7} fill="currentColor" aria-hidden="true" />{row.status}</span></td>
                      <td role="cell">{row.time}<span className="activity-mobile-utc" aria-hidden="true"> UTC</span></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
