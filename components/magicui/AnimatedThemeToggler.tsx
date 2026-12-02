"use client";

import { flushSync } from "react-dom";
import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

type Theme = "light" | "dark";
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

type AnimatedThemeTogglerProps = {
  theme: Theme;
  className: string;
  onThemeChange: (theme: Theme) => void;
};

/** Magic UI style circle-reveal theme switch, with a non-animated fallback. */
export function AnimatedThemeToggler({ theme, className, onThemeChange }: AnimatedThemeTogglerProps) {
  const [transitioning, setTransitioning] = useState(false);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (transitioning) return;
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const viewDocument = document as ViewTransitionDocument;
    const rect = event.currentTarget.getBoundingClientRect();

    const applyTheme = () => flushSync(() => onThemeChange(nextTheme));
    if (!viewDocument.startViewTransition || reducedMotion) {
      applyTheme();
      return;
    }

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.ceil(Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y),
    ));
    root.style.setProperty("--theme-toggle-x", `${x}px`);
    root.style.setProperty("--theme-toggle-y", `${y}px`);
    root.style.setProperty("--theme-toggle-radius", `${radius}px`);
    root.style.setProperty("--theme-toggle-duration", "520ms");
    root.dataset.themeTransition = "active";
    setTransitioning(true);

    try {
      const transition = viewDocument.startViewTransition(applyTheme);
      const cleanup = () => {
        root.style.removeProperty("--theme-toggle-x");
        root.style.removeProperty("--theme-toggle-y");
        root.style.removeProperty("--theme-toggle-radius");
        root.style.removeProperty("--theme-toggle-duration");
        delete root.dataset.themeTransition;
        setTransitioning(false);
      };
      void transition.finished.then(cleanup, cleanup);
    } catch {
      applyTheme();
      delete root.dataset.themeTransition;
      setTransitioning(false);
    }
  }

  return <button className={className} type="button" onClick={toggle} disabled={transitioning}
    aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
    <span className="theme-toggle-icon" key={theme} aria-hidden="true">{theme === "dark" ? <Sun size={18} /> : <Moon size={17} />}</span>
  </button>;
}
