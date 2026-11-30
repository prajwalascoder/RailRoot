"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GitFork, Menu, X } from "lucide-react";
import { navigation } from "@/config/site";
import { Brand } from "./brand";
import { ThemeSelector } from "./theme";

export function Header({ github }: { github?: string }) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const visible = navigation
        .filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 155)
        .sort((a, b) => (document.getElementById(b.id)?.getBoundingClientRect().top ?? 0) - (document.getElementById(a.id)?.getBoundingClientRect().top ?? 0));
      setActive(visible[0]?.id ?? "");
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Link className="brand-link" href="/#top" aria-label="Railroot home"><Brand eager /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`} aria-current={id === active ? "location" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="desktop-theme"><ThemeSelector /></div>
          {github && <a className="icon-button desktop-github" href={github} aria-label="Railroot on GitHub"><GitFork size={19} /></a>}
          <Link className="button button-primary button-small header-cta" href="/#early-access">Get Early Access</Link>
          <button className="icon-button drawer-toggle" type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><Menu size={23} /></button>
        </div>
      </div>
      <dialog ref={drawer} className="mobile-drawer" aria-labelledby="mobile-menu-title">
        <div className="drawer-head"><h2 id="mobile-menu-title">Navigation</h2><button className="icon-button" type="button" aria-label="Close navigation" onClick={() => drawer.current?.close()}><X size={22} /></button></div>
        <nav aria-label="Mobile navigation">
          {navigation.map(({ id, label }) => <Link key={id} href={`/#${id}`} aria-current={id === active ? "location" : undefined} onClick={() => drawer.current?.close()}>{label}</Link>)}
          {github && <a href={github}><GitFork size={18} /> GitHub</a>}
        </nav>
        <div className="drawer-actions"><Link className="button button-primary" href="/#early-access" onClick={() => drawer.current?.close()}>Get Early Access</Link><ThemeSelector label="Mobile color theme" /></div>
      </dialog>
    </header>
  );
}
