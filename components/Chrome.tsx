"use client";

import { Command, GitFork, Menu, Palette, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { github } from "../lib/company";
import { BrandMark } from "./BrandMark";
import { AnimatedThemeToggler } from "./magicui/AnimatedThemeToggler";

export const links = [
  ["#about", "Studio"], ["#services", "Services"], ["#lab", "Lab"], ["#work", "Work"], ["#contact", "Contact"],
] as const;
const destinations = [...links, ["#technology", "Technology"], ["#process", "Process"], ["#team", "Team"]] as const;

function ManilaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Manila", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="clock"><span className="signal" /> PHT <time>{time || "UTC+8"}</time></span>;
}

export function Navigation() {
  const [dark, setDark] = useState(false);
  const [palette, setPalette] = useState("pine");
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [query, setQuery] = useState("");
  const [terminal, setTerminal] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);

  const openPalette = () => {
    setQuery("");
    setMenu(false);
    dialog.current?.showModal();
    search.current?.focus();
  };
  useEffect(() => {
    let storedTheme: string | null = null;
    try { storedTheme = localStorage.getItem("632-theme"); } catch {}
    const isDark = storedTheme === "dark";
    setDark(isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    let storedPalette: string | null = null;
    try { storedPalette = localStorage.getItem("632-palette"); } catch {}
    const selectedPalette = ["pine", "ocean", "plum"].includes(storedPalette || "") ? storedPalette! : "pine";
    setPalette(selectedPalette);
    document.documentElement.dataset.palette = selectedPalette;
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else openPalette();
      }
      if (e.key === "Escape") setMenu(false);
    };
    const observed = ["#home", ...links.map(([id]) => id)].map(id => document.querySelector(id));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive("#" + entry.target.id);
    }, { rootMargin: "-20% 0px -58% 0px" });
    observed.forEach(el => { if (el) observer.observe(el); });
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); observer.disconnect(); };
  }, []);

  function applyTheme(theme: "light" | "dark") {
    const nextDark = theme === "dark";
    setDark(nextDark);
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("632-theme", theme); } catch {}
  }
  function togglePalette() {
    const palettes = ["pine", "ocean", "plum"];
    const next = palettes[(palettes.indexOf(palette) + 1) % palettes.length];
    setPalette(next);
    document.documentElement.dataset.palette = next;
    try { localStorage.setItem("632-palette", next); } catch {}
  }
  const hits = destinations.filter(([, title]) => title.toLowerCase().includes(query.trim().toLowerCase()));
  const consoleMatch = !query || "developer console".includes(query.trim().toLowerCase()) || query.trim() === "632";

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="scroll-progress" aria-hidden="true" />
    <header className="site-header">
      <div className="nav shell">
        <a href="#home" className="brand" onClick={() => setMenu(false)}><BrandMark className="brand-mark" /><span>6:32<span> SOLUTIONS</span></span></a>
        <nav className={menu ? "nav-links expanded" : "nav-links"} id="primary-nav" aria-label="Main navigation">
          {links.map(([href, label]) => <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="nav-tools">
          <ManilaClock />
          <button className="icon-button command-key" onClick={openPalette} aria-label="Open command palette" title="Command palette (Ctrl or Cmd + K)">
            <Command className="command-shortcut" size={16} aria-hidden="true" />
            <span className="command-shortcut">K</span>
            <Search className="command-search" size={16} aria-hidden="true" />
          </button>
          <AnimatedThemeToggler className="icon-button theme-toggle" theme={dark ? "dark" : "light"} onThemeChange={applyTheme} />
          <button className="icon-button palette-toggle" onClick={togglePalette} aria-label={`Change color palette. Current palette: ${palette}`} title={`Color palette: ${palette}`}><Palette size={17} aria-hidden="true" /><span className="palette-swatch" data-palette-swatch={palette} /></button>
          <button className="icon-button menu-toggle" aria-expanded={menu} aria-controls="primary-nav" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
    <dialog ref={dialog} className="palette" aria-labelledby="palette-title" onClose={() => setTerminal(false)} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className="palette-content">
        <div className="palette-title"><h2 id="palette-title">Command palette</h2><button className="icon-button" aria-label="Close command palette" onClick={() => dialog.current?.close()}><X size={18} /></button></div>
        <input ref={search} placeholder="Find a section or type 632" aria-label="Search commands" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
          if (e.key === "Enter" && hits[0]) { dialog.current?.close(); window.location.hash = hits[0][0]; }
          else if (e.key === "Enter" && consoleMatch) setTerminal(true);
        }} />
        {hits.map(([href, title]) => <a key={href} href={href} onClick={() => dialog.current?.close()}>{title}</a>)}
        {consoleMatch && <button className="palette-command" onClick={() => setTerminal(true)}>Developer console</button>}
        {terminal && <pre role="status">{"> boot studio\n6:32 ready. Hello, developer.\n> hint\nSend a packet in the engineering lab."}</pre>}
        {!hits.length && !consoleMatch && <p>No matching commands.</p>}
      </div>
    </dialog>
  </>;
}

export function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-top"><div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><a href="#contact" className="footer-cta">Let’s build it<span>.</span></a></div>
      <nav aria-label="Footer navigation">{destinations.map(([href, title]) => <a key={href} href={href}>{title}</a>)}<a href={github}><GitFork size={17} aria-hidden="true" /> GitHub</a></nav>
    </div>
    <div className="footer-wordmark" aria-hidden="true">6:32<span> SOLUTIONS</span></div>
    <div className="footer-meta"><span>© {new Date().getFullYear()} 6:32 Solutions</span><a href="#home">Back to top</a><ManilaClock /></div>
  </div></footer>;
}
