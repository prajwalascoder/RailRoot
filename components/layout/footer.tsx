import Link from "next/link";
import { GitFork, Camera, BriefcaseBusiness } from "lucide-react";
import { site } from "@/config/site";
import { Brand } from "./brand";
import { ThemeSelector } from "./theme";

export function Footer() {
  const socials = [
    { href: site.github, label: "GitHub", Icon: GitFork },
    { href: site.linkedin, label: "LinkedIn", Icon: BriefcaseBusiness },
    { href: site.instagram, label: "Instagram", Icon: Camera },
  ];
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand-link" href="/#top" aria-label="Railroot home"><Brand /></Link>
            <p>The unified infrastructure platform for modern engineering.</p>
          </div>
          <nav aria-label="Footer platform navigation"><h2>Platform</h2><Link href="/#modules">Modules</Link><Link href="/#product-preview">Product preview</Link><Link href="/#intelligence">Intelligence</Link></nav>
          <nav aria-label="Footer project navigation"><h2>Project</h2><Link href="/#open-source">Open source</Link><Link href="/#roadmap">Roadmap</Link>{site.contributing && <a href={site.contributing}>Contribute</a>}{site.contact && <a href={`mailto:${site.contact}`}>Contact</a>}</nav>
          <nav aria-label="Legal"><h2>Legal</h2><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms</Link></nav>
        </div>
        <div className="footer-bottom">
          <p>Railroot is under active development. Product features and interfaces shown are previews and may change before launch.</p>
          <div className="footer-actions">
            {socials.map(({ href, label, Icon }) => href && <a key={label} className="icon-button" href={href} aria-label={label}><Icon size={18} /></a>)}
            <ThemeSelector label="Footer color theme" />
          </div>
        </div>
      </div>
    </footer>
  );
}
