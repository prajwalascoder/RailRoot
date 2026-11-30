import { Dashboard } from "@/components/dashboard/dashboard";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProductPreview() {
  return <section id="product-preview" className="section preview-section" aria-labelledby="preview-title">
    <div className="shell">
      <Reveal><SectionHeading id="preview-title" label="PRODUCT PREVIEW" title="One workspace for the whole picture." description="Switch between services and follow the activity that matters, from a single delivery to the health of your infrastructure." /></Reveal>
      <Dashboard />
    </div>
  </section>;
}
