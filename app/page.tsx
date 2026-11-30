import type { Metadata } from "next";
import { site } from "@/config/site";
import { Architecture } from "@/components/sections/architecture";
import { Developer } from "@/components/sections/developer";
import { EarlyAccess } from "@/components/sections/early-access";
import { Hero } from "@/components/sections/hero";
import { Intelligence } from "@/components/sections/intelligence";
import { Modules } from "@/components/sections/modules";
import { Platform } from "@/components/sections/platform";
import { ProductPreview } from "@/components/sections/product-preview";
import { OpenSource, Roadmap } from "@/components/sections/project";

export const metadata: Metadata = { ...(site.origin && { alternates: { canonical: site.origin } }) };

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    description: site.description,
    ...(site.origin && { url: site.origin }),
    publisher: {
      "@type": "Organization",
      name: site.name,
      ...(site.origin && { logo: `${site.origin}/branding/wordmark-light.png` }),
    },
  };
  return (
    <main id="main-content" tabIndex={-1}>
      <div id="top" />
      <Hero />
      <Platform />
      <Modules />
      <ProductPreview />
      <Intelligence />
      <Developer />
      <Architecture />
      <OpenSource />
      <Roadmap />
      <EarlyAccess />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
