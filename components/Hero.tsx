"use client";

import { ArrowDown, ArrowUpRight, Crosshair } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TEAM } from "../lib/company";

function BrandClock() {
  const reducedMotion = useReducedMotion();
  return <div className="team-emblem" aria-hidden="true">
    <motion.div className="team-orbit team-orbit-outer" animate={reducedMotion ? undefined : { rotate: [0, 4, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
    <motion.div className="team-orbit team-orbit-inner" animate={reducedMotion ? undefined : { rotate: [0, 5, 0] }} transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }} />
    {TEAM.map((member, index) => <motion.div className="team-orbit-person" data-person={index} key={member.name} initial={reducedMotion ? false : { opacity: 0, scale: .72 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .65, delay: reducedMotion ? 0 : index * .12, ease: "easeOut" }}>
      <img src={member.avatar} alt="" />
      <span>{member.name.split(" ")[0]}</span>
    </motion.div>)}
    <motion.div className="team-emblem-center" initial={reducedMotion ? false : { opacity: 0, scale: .84 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .7, delay: reducedMotion ? 0 : .2, ease: "easeOut" }}><span>6:32</span><small>SOLUTIONS</small></motion.div>
    <span className="team-emblem-caption">SIX PEOPLE · ONE TEAM</span>
  </div>;
}

export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const { currentTarget: el, clientX, clientY } = event;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--px", String((clientX - rect.left) / rect.width - .5));
  el.style.setProperty("--py", String((clientY - rect.top) / rect.height - .5));
}
export function resetPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--px");
  event.currentTarget.style.removeProperty("--py");
}

export default function Hero() {
  const frame = useRef<HTMLDivElement>(null);
  const [figure, setFigure] = useState("6:32");
  const scrambleFrame = useRef(0);
  function scramble() {
    if (matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    cancelAnimationFrame(scrambleFrame.current);
    const start = performance.now();
    let previous = -1;
    const animate = (now: number) => {
      const tick = Math.floor((now - start) / 55);
      if (tick >= 8) { setFigure("6:32"); return; }
      if (tick !== previous) {
        previous = tick;
        const mask = Math.floor(tick / 2);
        setFigure([... "6:32"].map((digit, i) => digit === ":" || i <= mask ? digit : String(Math.floor(Math.random() * 10))).join(""));
      }
      scrambleFrame.current = requestAnimationFrame(animate);
    };
    scrambleFrame.current = requestAnimationFrame(animate);
  }
  useEffect(() => {
    return () => cancelAnimationFrame(scrambleFrame.current);
  }, []);

  return <section className="hero shell" id="home" aria-labelledby="hero-title">
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="eyebrow hero-enter"><span className="signal" /> INDEPENDENT SOFTWARE STUDIO</p>
        <h1 id="hero-title" className="hero-enter">We build<br />what&apos;s <em>next<span>.</span></em></h1>
        <p className="hero-description hero-enter">We design and engineer web applications, SaaS platforms, and digital systems for businesses ready to move forward.</p>
        <div className="hero-actions hero-enter">
          <a className="button primary magnetic" onPointerMove={trackPointer} onPointerLeave={resetPointer} href="#contact">Start a project <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="button secondary magnetic" onPointerMove={trackPointer} onPointerLeave={resetPointer} href="#lab">Explore the lab</a>
        </div>
      </div>
      <div className="hero-visual" ref={frame} onPointerEnter={scramble} onPointerMove={trackPointer} onPointerLeave={resetPointer} aria-label="6:32 brand clock illustration">
        <div className="visual-grid" />
        <div className="visual-top"><span><Crosshair size={15} /> 6:32 / BRAND MARK</span><span>STUDIO IDENTITY</span></div>
        <div className="orb-region"><BrandClock /></div>
        <div className="visual-bottom"><span>DESIGN · ENGINEERING · DELIVERY</span><span className="axis">BUILT BY 6:32</span></div>
        <i className="corner corner-a" /><i className="corner corner-b" /><i className="corner corner-c" /><i className="corner corner-d" />
      </div>
    </div>
    <div className="hero-rail"><a href="#about"><ArrowDown size={15} aria-hidden="true" /> SCROLL TO EXPLORE</a><span>DESIGN <b>✳</b> ENGINEERING <b>✳</b> DELIVERY</span></div>
  </section>;
}
