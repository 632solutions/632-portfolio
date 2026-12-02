"use client";

import { useEffect } from "react";
import { Navigation, Footer } from "./Chrome";
import Hero from "./Hero";
import { About, Services, Team, Technology, Process } from "./Sections";
import { EngineeringLab, Work } from "./Lab";
import Contact from "./Contact";

export default function Studio() {
  useEffect(() => {
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    const update = () => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${limit > 0 ? Math.min(1, window.scrollY / limit) : 0})`;
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    const media = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let cleanup: (() => void) | undefined;
    let revision = 0;
    const sync = async () => {
      const current = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (!media.matches) return;
      const { activateMotion } = await import("../lib/motion");
      if (current === revision && media.matches) cleanup = activateMotion();
    };
    void sync().catch(() => {});
    const change = () => { void sync().catch(() => {}); };
    media.addEventListener("change", change);
    return () => {
      revision++;
      cleanup?.();
      media.removeEventListener("change", change);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return <><div className="pointer-guide" aria-hidden="true" /><Navigation /><main id="main"><Hero /><About /><Services /><EngineeringLab /><Work /><Technology /><Process /><Team /><Contact /></main><Footer /></>;
}
