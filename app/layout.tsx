import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/layout/theme";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: site.origin ? new URL(site.origin) : undefined,
  title: { default: site.title, template: "%s | Railroot" },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website", title: site.title, description: site.description, siteName: site.name,
    ...(site.origin && { url: site.origin }),
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Header github={site.github} />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
