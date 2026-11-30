import { Activity, Bell, Check, DatabaseBackup, FlaskConical, Layers3, Timer, Webhook, Workflow } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const toolIcons = [Webhook, Timer, Layers3, Bell, FlaskConical, DatabaseBackup];
const challenges = ["Too many disconnected tools", "Complex integrations", "Fragmented monitoring", "Difficult failure recovery", "Increasing operational overhead", "Limited visibility across services"];

export function Platform() {
  return (
    <section id="platform" className="section platform-section" aria-labelledby="platform-title">
      <div className="shell">
        <Reveal>
          <SectionHeading id="platform-title" label="THE PLATFORM" title={<>Modern infrastructure<br className="desktop-break" /> shouldn’t be this fragmented.</>} description="Each backend workflow comes with its own tools, integrations and alerts. When something fails, finding the full story takes too much work." />
        </Reveal>
        <div className="comparison">
          <article className="comparison-card">
            <div className="comparison-label"><Workflow size={18} /> <h3>Traditional infrastructure</h3></div>
            <div className="fragment-diagram" aria-hidden="true">
              {toolIcons.map((Icon, index) => <div key={index}><span><Icon size={21} /></span><i /></div>)}
            </div>
            <ul className="comparison-list">{challenges.map((item) => <li key={item}><span className="dash-mark" />{item}</li>)}</ul>
          </article>
          <article className="comparison-card comparison-unified">
            <div className="comparison-label"><span className="mini-brand"><Brand symbol /></span><h3>With Railroot</h3></div>
            <div className="unified-diagram" aria-hidden="true"><div>{toolIcons.map((Icon, index) => <Icon key={index} size={20} />)}</div><span /><div className="unified-base"><Activity size={15} /> Shared observability</div></div>
            <ul className="comparison-list">
              {["One workspace for six services", "Shared APIs and SDKs", "Connected logs, metrics and traces", "Recovery workflows in context", "Common controls for teams", "Visibility across infrastructure"].map((item) => <li key={item}><Check size={15} />{item}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
