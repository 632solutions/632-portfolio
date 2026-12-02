"use client";

import { Download, Send } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SERVICES } from "../lib/company";
import { Heading } from "./Sections";

const fields = ["Scope", "Requirements", "Review"] as const;
const initial = { type: "", services: [] as string[], budget: "", timeline: "", requirements: "", name: "", email: "" };
const delivery = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_nnzo7iq",
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_foei9af",
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "S2dyak9fU9Ek2nJUm",
};

export default function Contact() {
  const [draft, setDraft] = useState(initial);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const changed = useRef(false);
  const submitting = useRef(false);
  const reduced = useReducedMotion();
  const standalone = process.env.NEXT_PUBLIC_STANDALONE === "true";
  const brief = [
    ["Project type", draft.type], ["Services", draft.services.join(", ") || "To discuss"], ["Budget", draft.budget], ["Timeline", draft.timeline],
    ["Requirements", draft.requirements.trim()], ["Contact", `${draft.name.trim()} <${draft.email.trim()}>`],
  ];
  const text = brief.map(([label, value]) => `${label}: ${value}`).join("\n\n");

  useEffect(() => { if (changed.current) heading.current?.focus(); }, [step]);
  function go(next: number) { changed.current = true; setStep(next); }
  function download() {
    const url = URL.createObjectURL(new Blob([`6:32 Solutions — Project brief\n\n${text}\n`], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "632-project-brief.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 2) { go(step + 1); return; }
    if (standalone || submitting.current || status === "sent") return;
    submitting.current = true;
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(delivery.service, delivery.template, {
        from_name: draft.name.trim(), from_email: draft.email.trim(), reply_to: draft.email.trim(), project_type: draft.type, message: text,
      }, { publicKey: delivery.key, limitRate: { id: "632-inquiry", throttle: 10000 } });
      setStatus("sent");
    } catch { setStatus("error"); }
    finally { submitting.current = false; }
  }

  return <section className="section contact" id="contact"><div className="shell contact-layout">
    <Heading label="PROJECT INQUIRY" title="What are you building?" description="Put your ideas into a brief. Tell us what you need, when you need it, and how we can reach you." />
    <form className="wizard" onSubmit={advance}>
      <ol className="wizard-progress" aria-label="Inquiry progress">{fields.map((field, i) => <li key={field} data-complete={i <= step} aria-current={i === step ? "step" : undefined}><span>0{i + 1}</span>{field}</li>)}</ol>
      <motion.div key={step} className="wizard-step" initial={reduced ? false : { opacity: 0, x: 9 }} animate={{ opacity: 1, x: 0 }}>
        <h3 ref={heading} tabIndex={-1}>{["Define the scope", "Tell us what you need", "Review your brief"][step]}</h3>
        {step === 0 && <>
          <label>Project type<select required value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value })}><option value="">Select a project type</option>{[...SERVICES.map(s => s.title), "Other / exploring"].map(s => <option key={s}>{s}</option>)}</select></label>
          <fieldset><legend>Required services <small>Optional</small></legend><div className="service-checks">{SERVICES.map(service => <label key={service.title}><input type="checkbox" checked={draft.services.includes(service.title)} onChange={e => setDraft({ ...draft, services: e.target.checked ? [...draft.services, service.title] : draft.services.filter(s => s !== service.title) })} />{service.title}</label>)}</div></fieldset>
          <div className="form-pair"><label>Estimated budget<select required value={draft.budget} onChange={e => setDraft({ ...draft, budget: e.target.value })}><option value="">Select a range</option>{["Under ₱100,000", "₱100,000–₱249,999", "₱250,000–₱499,999", "₱500,000+", "To discuss"].map(s => <option key={s}>{s}</option>)}</select></label>
          <label>Preferred timeline<select required value={draft.timeline} onChange={e => setDraft({ ...draft, timeline: e.target.value })}><option value="">Select a timeline</option>{["Within 1 month", "1–3 months", "3–6 months", "Flexible"].map(s => <option key={s}>{s}</option>)}</select></label></div>
        </>}
        {step === 1 && <>
          <label>Project requirements<textarea required rows={5} maxLength={4000} value={draft.requirements} onChange={e => { e.currentTarget.setCustomValidity(e.target.value.trim().length >= 15 ? "" : "Add at least 15 characters about your project."); setDraft({ ...draft, requirements: e.target.value }); }} placeholder="What should the product do, and who is it for?" /></label>
          <div className="form-pair"><label>Name<input required autoComplete="name" maxLength={100} pattern=".*\S.*" value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label><label>Email<input required type="email" autoComplete="email" maxLength={254} value={draft.email} onChange={e => setDraft({ ...draft, email: e.target.value })} /></label></div>
        </>}
        {step === 2 && <>
          <dl className="brief">{brief.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {standalone && <p className="form-note">Download your brief to keep a copy from this offline prototype.</p>}
          <p className="form-note" role="status">{status === "sent" ? "Your inquiry was accepted for delivery." : status === "error" ? "Delivery could not be confirmed. Try again or download your brief." : ""}</p>
        </>}
      </motion.div>
      <div className="wizard-actions">
        {step > 0 && <button className="button secondary" type="button" disabled={status === "sending" || status === "sent"} onClick={() => { setStatus("idle"); go(step - 1); }}>Back</button>}
        {step === 2 && <button type="button" className="button secondary" onClick={download}><Download size={16} aria-hidden="true" /> Download brief</button>}
        {step < 2 ? <button className="button primary" type="submit">Continue</button> : !standalone && <button className="button primary" type="submit" disabled={status === "sending" || status === "sent"}><Send size={16} aria-hidden="true" /> {status === "sending" ? "Sending…" : status === "sent" ? "Inquiry sent" : "Send inquiry"}</button>}
      </div>
    </form>
  </div></section>;
}
