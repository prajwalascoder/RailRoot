import { ChevronDown, Check } from "lucide-react";
import { modules } from "@/config/modules";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ModuleArt } from "@/components/visualizations/module-art";

export function Modules() {
  return (
    <section id="modules" className="section modules-section" aria-labelledby="modules-title">
      <div className="shell">
        <Reveal><SectionHeading id="modules-title" label="PLANNED PLATFORM CAPABILITIES" title={<>Six powerful systems.<br className="desktop-break" /> One unified platform.</>} description="Explore the services Railroot is building and try a simulated workflow for each." /></Reveal>
        <div className="module-grid">
          {modules.map(({ id, fullTitle, icon: Icon, description, features }) => (
            <article className="module-card" key={id}>
              <span className="feature-icon"><Icon size={21} /></span>
              <h3>{fullTitle}</h3>
              <p>{description}</p>
              <ModuleArt id={id} />
              <details className="module-details">
                <summary>Explore capabilities <ChevronDown size={15} /></summary>
                <ul>{features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
