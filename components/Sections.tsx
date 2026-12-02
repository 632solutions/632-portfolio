"use client";

import { ArrowUpRight, Box, Check, CircleDot, Code2, CreditCard, Database, FileText, Layers3, Monitor, Palette, Plus, Rocket, ShieldCheck, ShoppingCart, Smartphone, Workflow } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SERVICES, STACK, TEAM } from "../lib/company";
import { stages } from "../lib/lab";
import { BrandMark } from "./BrandMark";

export function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span className="signal" /> {label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}

export function About() {
  return <section id="about" className="section shell">
    <div className="about-layout">
      <Heading label="THE STUDIO" title="One team. From idea to launch." />
      <div className="about-copy"><p>6:32 Solutions is a web design and development team building fast, scalable products for startups and businesses.</p><p>Designers, frontend and backend engineers, and QA work together from the first prototype through deployment and support.</p><a href="#team" className="text-link">Meet the team <ArrowUpRight size={17} /></a></div>
    </div>
    <div className="principles">
      {[["Build around real needs", "We use business objectives and user feedback to guide product decisions."], ["Show work early", "Short sprints and regular reviews keep priorities visible."], ["Own the details", "We test the whole experience and support it after launch."]].map(([title, copy], i) => <div key={title}><span className="eyebrow">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></div>)}
    </div>
  </section>;
}

const serviceDetails = [
  { eyebrow: "FULL-STACK WEB", title: "Interfaces backed by working systems.", description: "We design and build responsive web applications, connecting clear user interfaces to the business logic, APIs, and data behind them.", tools: ["React", "Laravel", "REST APIs"], rows: ["Accessible interface", "Application logic", "Relational data"] },
  { eyebrow: "PRODUCT ENGINEERING", title: "From a product idea to a usable platform.", description: "We bring frontend, backend, database, and cloud development together to shape complete products, including the workflows and integrations people rely on.", tools: ["Next.js", "Laravel", "AWS"], rows: ["User experience", "Product workflows", "Cloud services"] },
  { eyebrow: "COMMERCE SYSTEMS", title: "The storefront and the system behind it.", description: "We build online shopping experiences with browsable product catalogues, filtering, cart management, and checkout, supported by practical web and database engineering.", tools: ["HTML", "CSS", "Bootstrap"], rows: ["Product catalogue", "Cart experience", "Checkout flow"] },
  { eyebrow: "INFORMATION SYSTEMS", title: "Turn records into a clear working view.", description: "We develop information systems for structured records, document handling, evaluation workflows, and reporting, with interfaces designed around day-to-day operations.", tools: ["Laravel", "MySQL", "Filament"], rows: ["Structured records", "System workflows", "Reports and views"] },
  { eyebrow: "CONNECTED WORKFLOWS", title: "Connect services and keep work moving.", description: "We connect applications and third-party services through APIs, and build cloud workflows that process events and persist data reliably.", tools: ["REST APIs", "AWS Lambda", "DynamoDB"], rows: ["API request", "Cloud processing", "Stored result"] },
  { eyebrow: "WEB & MOBILE", title: "Design the experience across screens.", description: "We take ideas from user flows and interface prototypes through responsive web and mobile application development.", tools: ["Figma", "React", "Flutter"], rows: ["User flow", "Interface prototype", "Responsive product"] },
  { eyebrow: "CONTENT MANAGEMENT", title: "A manageable site with a clear identity.", description: "We create content-managed websites that present products clearly, support responsive browsing, and give teams a practical way to maintain their content.", tools: ["WordPress", "Laravel", "UI/UX"], rows: ["Brand presentation", "Editable content", "Published pages"] },
  { eyebrow: "QUALITY & DELIVERY", title: "Plan the work and check each release.", description: "We coordinate project work, define test scenarios, check functionality, and review releases to support clear and dependable delivery.", tools: ["Jira", "GitHub", "Manual testing"], rows: ["Delivery plan", "Test scenarios", "Release review"] },
];
const serviceIcons = [Monitor, Layers3, ShoppingCart, Database, Workflow, Smartphone, FileText, ShieldCheck];

export function Services() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const detail = serviceDetails[selected];
  const ServiceIcon = serviceIcons[selected];
  return <section id="services" className="section section-lined"><div className="shell">
    <Heading label="CAPABILITIES" title="What we build." description="Choose a service to see how the pieces fit together." />
    <div className="services-layout">
      <div className="service-list">{SERVICES.map((service, i) => <button key={service.title} aria-pressed={i === selected} aria-controls="service-details" onClick={() => setSelected(i)}><span>{String(i + 1).padStart(2, "0")}</span>{service.title}<Plus size={17} aria-hidden="true" /></button>)}</div>
      <div className="service-card" id="service-details" aria-live="polite">
        <motion.div className="service-demo" key={selected} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .32 }}>
          <div className="service-demo-top"><span><span className="signal" /> {detail.eyebrow}</span><span>6:32 / BUILD</span></div>
          <div className="service-demo-heading"><div><p className="eyebrow">{SERVICES[selected].title}</p><h3>{detail.title}</h3></div><motion.div className="service-demo-mark" animate={reduced ? undefined : { rotate: [0, 8, 0], y: [0, -5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><ServiceIcon size={36} strokeWidth={1.25} /></motion.div></div>
          <div className="service-demo-flow">{detail.rows.map((row, index) => <div className="service-demo-row" key={row}><motion.span className="service-demo-index" initial={reduced ? false : { scale: .75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: reduced ? 0 : index * .13 }}><Check size={15} /></motion.span><span>{row}</span><span className="service-demo-tool">{detail.tools[index]}</span></div>)}</div>
          <div className="service-demo-stack"><span className="eyebrow">TEAM TOOLKIT</span>{detail.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
        </motion.div>
        <motion.div key={`copy-${selected}`} initial={reduced ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} className="service-description">
          <p>{detail.description}</p><p className="service-proof">{SERVICES[selected].desc}</p>
        </motion.div>
      </div>
    </div>
  </div></section>;
}

const groups = Object.entries(STACK);
const stackIcons = [Palette, Code2, Workflow, Rocket, Database, Box, Layers3, CircleDot];
const stackPositions = [
  { ring: "outer", x: 50, y: 11 },
  { ring: "inner", x: 77, y: 33 },
  { ring: "outer", x: 84, y: 60 },
  { ring: "inner", x: 68, y: 80 },
  { ring: "outer", x: 50, y: 91 },
  { ring: "inner", x: 30, y: 80 },
  { ring: "outer", x: 16, y: 60 },
  { ring: "inner", x: 24, y: 33 },
];

export function Technology() {
  const [current, setCurrent] = useState(0);
  const reducedMotion = useReducedMotion();
  return <section id="technology" className="section section-lined"><div className="shell technology-layout">
    <div><Heading label="TECHNOLOGY ECOSYSTEM" title="Tools for every layer." description="Explore the technologies we use across design, application development, data and testing." />
      <div className="stack-panel" id="stack-detail" aria-live="polite"><h3>{groups[current][0]}</h3><ul>{groups[current][1].map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <div className="constellation">
      <svg className="constellation-lines" viewBox="0 0 400 360" preserveAspectRatio="none" aria-hidden="true">
        <ellipse className="orbit-ring" cx="200" cy="180" rx="174" ry="153" />
        <ellipse className="orbit-ring inner-ring" cx="200" cy="180" rx="114" ry="98" />
        {stackPositions.map((point, index) => {
          const x = point.x * 4;
          const y = point.y * 3.6;
          const dx = x - 200;
          const dy = y - 180;
          const length = Math.hypot(dx, dy);
          const inset = 30 / length;
          return <line key={index} className="constellation-link" x1={200 + dx * inset} y1={180 + dy * inset} x2={x} y2={y} data-ring={point.ring} />;
        })}
      </svg>
      <BrandMark className="constellation-mark" size={62} />
      {groups.map(([group], index) => {
        const Icon = stackIcons[index];
        const position = stackPositions[index];
        return <motion.button key={group} data-node={index} data-ring={position.ring} style={{ left: `${position.x}%`, top: `${position.y}%` }} aria-pressed={index === current} aria-controls="stack-detail" onClick={() => setCurrent(index)} initial={reducedMotion ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .4, delay: reducedMotion ? 0 : index * .055 }}><Icon size={16} aria-hidden="true" />{group}</motion.button>;
      })}
    </div>
  </div></section>;
}

export function Process() {
  const [current, setCurrent] = useState(0);
  const reduced = useReducedMotion();
  return <section id="process" className="section process"><div className="shell">
    <Heading label="DEVELOPMENT PROCESS" title="How ideas ship." />
    <div className="process-track" aria-label="Development stages">{stages.map(([label], index) => <button key={label} aria-pressed={current === index} aria-controls="process-stage" onClick={() => setCurrent(index)}><span>0{index + 1}</span>{label}</button>)}</div>
    <div id="process-stage" aria-live="polite"><motion.div className="process-panel" key={current} initial={reduced ? false : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}>
      <span className="process-number">0{current + 1}</span><div><h3>{stages[current][0]}</h3><p>{stages[current][1]}</p><p className="eyebrow">DELIVERABLE · {stages[current][2]}</p></div>
    </motion.div></div>
  </div></section>;
}

export function Team() {
  return <section id="team" className="section shell"><Heading label="THE TEAM" title="People behind the build." />
    <div className="team-grid">{TEAM.map(member => <details key={member.name} className="team-member">
      <summary><img src={member.avatar} alt="" width="76" height="76" loading="lazy" /><span><strong>{member.name}</strong><small>{member.role}</small></span><Plus size={18} aria-hidden="true" /></summary>
      <p>{member.bio}</p><p className="team-skills">{member.skills.join(" · ")}</p><a className="text-link" href={member.link}>Portfolio <ArrowUpRight size={16} /></a>
    </details>)}</div>
  </section>;
}
