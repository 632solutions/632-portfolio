"use client";

import { Activity, ArrowUpRight, Box, Database, Monitor, Play, Radio } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { demos, systems } from "../lib/lab";
import { Heading } from "./Sections";
import { resetPointer, trackPointer } from "./Hero";

function Diagram({ nodes, stage = -1 }: { nodes: readonly string[]; stage?: number }) {
  const icons = [Monitor, Box, Database];
  return <div className="diagram">{nodes.map((node, i) => {
    const Icon = icons[i];
    return <div className="diagram-item" key={node}><div className="system-node" data-active={stage === i}><Icon size={24} strokeWidth={1.4} aria-hidden="true" /><span>{node}</span></div>{i < nodes.length - 1 && <span className="connection" data-active={stage === i + 1} aria-hidden="true" />}</div>;
  })}</div>;
}

export function EngineeringLab() {
  const [mode, setMode] = useState(0);
  const [step, setStep] = useState(-1);
  const system = systems[mode];
  const timers = useRef<number[]>([]);
  function clear() { timers.current.forEach(window.clearTimeout); timers.current = []; }
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  function run() {
    clear();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(3); return; }
    setStep(0);
    timers.current = [1, 2, 3].map(i => window.setTimeout(() => setStep(i), i * 475));
  }

  return <section id="lab" className="section lab"><div className="shell">
    <Heading label="INTERACTIVE ENGINEERING LAB" title="See the system think." description="Trace a request through eight architecture models. Activity and outputs in this lab are simulated." />
    <div className="lab-frame">
      <div className="lab-toolbar"><span><Radio size={16} /> SYSTEM SIMULATOR</span><span><span className="signal" /> {step === 3 ? "COMPLETE" : step >= 0 ? "RUNNING" : "READY"}</span></div>
      <div className="lab-layout">
        <div className="lab-modes" aria-label="Architecture modes">{systems.map(({ label }, i) => <button key={label} aria-pressed={i === mode} aria-controls="lab-experiment" onClick={() => { clear(); setStep(-1); setMode(i); }}>{label}</button>)}</div>
        <div id="lab-experiment" className="experiment">
          <div className="experiment-header"><div><p className="eyebrow">ARCHITECTURE</p><h3>{system.label}</h3></div><button className="button lab-run" onClick={run} disabled={step >= 0 && step < 3}><Play size={15} aria-hidden="true" /> Run simulation</button></div>
          <Diagram nodes={system.nodes} stage={step} />
          <p>{system.detail}</p>
          <div className="console" role="status"><span className="console-prefix">›</span>{step < 0 ? "Waiting for a simulation." : step === 3 ? system.response : `${system.event} · ${system.nodes[step]}`}</div>
        </div>
      </div>
    </div>
  </div></section>;
}

function Demo({ demo }: { demo: typeof demos[number] }) {
  const [period, setPeriod] = useState(0);
  const values = demo.values[period];
  const peak = Math.max(...values);
  return <article className="work-card" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
    <div className="preview">
      <div className="preview-toolbar"><span className="browser-dots" aria-hidden="true">● ● ●</span><span>INTERACTIVE DEMO</span><Activity size={16} aria-hidden="true" /></div>
      <div className="preview-body">
        <div className="preview-top"><div><p>Peak activity</p><strong>{peak}</strong></div><div className="periods" aria-label="Reporting period">{["Week", "Month"].map((label, i) => <button key={label} aria-pressed={period === i} onClick={() => setPeriod(i)}>{label}</button>)}</div></div>
        <div className="chart" role="img" aria-label={`Simulated activity by interval, ${values.join(", ")}`}>{values.map((value, i) => <i key={i} style={{ height: value + "%" }} />)}</div>
        <div className="chart-dates"><span>{period ? "Start of month" : "Monday"}</span><span>{period ? "End of month" : "Sunday"}</span></div>
      </div>
    </div>
    <div className="work-copy"><p className="eyebrow">{demo.type}</p><h3>{demo.title}</h3><details><summary>Explore the build <ArrowUpRight size={16} /></summary><p><strong>Challenge.</strong> {demo.challenge}</p><p><strong>Approach.</strong> {demo.solution}</p><p><strong>Illustrative stack.</strong> {demo.stack.join(" · ")}</p><Diagram nodes={systems[demo.system].nodes} /></details></div>
  </article>;
}

export function Work() {
  return <section id="work" className="section shell">
    <Heading label="PROJECT SHOWCASE" title="Patterns in practice." description="Try two interactive prototypes with simulated data and explore the architecture behind each one." />
    <div className="work-grid">{demos.map(demo => <Demo demo={demo} key={demo.title} />)}</div>
  </section>;
}
