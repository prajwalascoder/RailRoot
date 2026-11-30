import type { ReactNode } from "react";

export function SectionHeading({ id, label, title, description }: { id: string; label: string; title: ReactNode; description?: ReactNode }) {
  return <div className="section-heading">
    <p className="eyebrow"><span />{label}</p>
    <h2 id={id}>{title}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>;
}
