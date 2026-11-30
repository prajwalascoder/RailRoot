import { Boxes, Cloud, CodeXml, GitFork, Server, Users } from "lucide-react";
import { site } from "@/config/site";
import { roadmap } from "@/config/roadmap";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const principles = [
  { title: "Transparent core", description: "Inspect the infrastructure your applications depend on and understand how it works.", icon: CodeXml },
  { title: "Self-hosting", description: "Run the platform in an environment you control and retain ownership of your data.", icon: Server },
  { title: "Community contributions", description: "Help shape the core through feedback and contributions.", icon: Users },
  { title: "Extensible architecture", description: "Build on shared APIs and integrate Railroot with the tools your team uses.", icon: Boxes },
  { title: "Optional managed cloud", description: "Choose a managed deployment if you prefer Railroot to operate the platform.", icon: Cloud },
  { title: "Optional premium AI", description: "Add investigation and engineering intelligence capabilities as needed.", icon: GitFork },
];

export function OpenSource() {
  return <section id="open-source" className="section open-section" aria-labelledby="open-title">
    <div className="shell open-grid">
      <Reveal>
        <SectionHeading id="open-title" label="OPEN SOURCE" title="Open by design." description="Railroot is planning an open-source core so developers can inspect, run and extend the infrastructure they depend on." />
        {(site.github || site.contributing) && <div className="inline-actions">{site.github && <a href={site.github} className="button button-secondary"><GitFork size={17} /> GitHub</a>}{site.contributing && <a href={site.contributing} className="button button-secondary">Contribution guide</a>}</div>}
      </Reveal>
      <div className="principles">
        {principles.map(({ title, description, icon: Icon }) => <article key={title}><Icon size={20} /><div><h3>{title}</h3><p>{description}</p></div></article>)}
      </div>
    </div>
  </section>;
}

export function Roadmap() {
  return <section id="roadmap" className="section roadmap-section" aria-labelledby="roadmap-title">
    <div className="shell">
      <Reveal><SectionHeading id="roadmap-title" label="DEVELOPMENT ROADMAP" title="Where we’re headed." description="The milestones that shape Railroot’s path from platform foundations to general availability." /></Reveal>
      <ol className="roadmap">{roadmap.map(({ title, description }) => <li key={title}><span className="roadmap-node" aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
    </div>
  </section>;
}
