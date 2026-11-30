import { Brand } from "@/components/layout/brand";
import { WaitlistForm } from "@/components/forms/waitlist";
import { SectionHeading } from "@/components/ui/section-heading";

export function EarlyAccess() {
  return <section id="early-access" className="section early-section" aria-labelledby="early-title">
    <div className="shell early-grid">
      <div className="early-copy">
        <div className="early-symbol" aria-hidden="true"><Brand symbol /></div>
        <SectionHeading id="early-title" label="EARLY ACCESS" title="The next chapter of backend infrastructure is coming." description="Join the early-access list and be among the first to explore Railroot as we build it." />
      </div>
      <WaitlistForm />
    </div>
  </section>;
}
