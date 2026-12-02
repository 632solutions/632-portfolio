import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { useTheme, useInView, SectionLabel, SectionHeading, GradText } from '../hooks.jsx'

// ─── YOUR EMAILJS CREDENTIALS ─────────────────────────────────────────────────
const EJS_SERVICE_ID  = 'service_nnzo7iq'   // e.g. 'service_abc123'
const EJS_TEMPLATE_ID = 'template_foei9af'  // e.g. 'template_xyz789'
const EJS_PUBLIC_KEY  = 'S2dyak9fU9Ek2nJUm'   // e.g. 'aBcDeFgHiJkLmNoP'
// ──────────────────────────────────────────────────────────────────────────────

// ─── EMAIL VALIDATION ─────────────────────────────────────────────────────────

// 1. Strict RFC-5321 format check
const VALID_FORMAT = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/

// 2. Known disposable / throwaway email domains
const DISPOSABLE = new Set([
  'mailinator.com','guerrillamail.com','guerrillamail.net','guerrillamail.org',
  'guerrillamail.biz','guerrillamail.de','guerrillamailblock.com','grr.la',
  'sharklasers.com','spam4.me','trashmail.com','trashmail.at','trashmail.io',
  'trashmail.me','trashmail.net','dispostable.com','yopmail.com','yopmail.fr',
  'cool.fr.nf','jetable.fr.nf','nospam.ze.tc','nomail.xl.cx','mega.zik.dj',
  'speed.1s.fr','courriel.fr.nf','moncourrier.fr.nf','monemail.fr.nf',
  'monmail.fr.nf','10minutemail.com','10minutemail.net','10minutemail.org',
  'tempmail.com','temp-mail.org','fakeinbox.com','mailnull.com','spamgourmet.com',
  'spamgourmet.net','spamgourmet.org','throwam.com','throwaway.email',
  'maildrop.cc','discard.email','mailnesia.com','mailnull.com','nwldx.com',
  'spamspot.com','spamthisplease.com','binkmail.com','bobmail.info',
  'chammy.info','devnullmail.com','letthemeatspam.com','mailinater.com',
  'spamavert.com','tempr.email','getairmail.com','filzmail.com','owlpic.com',
  'tempinbox.com','spamherelots.com','spamhereplease.com','mailexpire.com',
  'objectmail.com','obobbo.com','rppkn.com','spamgob.com',
])

// 3. Known legit popular domains (always pass without extra checks)
const LEGIT = new Set([
  'gmail.com','yahoo.com','yahoo.co.uk','yahoo.com.ph','hotmail.com',
  'hotmail.co.uk','outlook.com','outlook.ph','live.com','icloud.com',
  'me.com','mac.com','protonmail.com','proton.me','zoho.com',
  'aol.com','msn.com','googlemail.com','ymail.com','rocketmail.com',
])

// 4. Suspicious patterns
const SUSPICIOUS_LOCAL = /^(test|admin|noreply|no-reply|info|user|example|fake|abc|xyz|asdf|qwerty|123|temp|null|none)$/i
const REPEATED_CHARS   = /(.)\1{4,}/  // e.g. aaaaa@...
const NUMBERS_ONLY     = /^\d+$/

function validateEmail(email) {
  const lower = email.toLowerCase().trim()

  if (!lower) return { ok: false, msg: 'Email is required.' }
  if (!VALID_FORMAT.test(lower)) return { ok: false, msg: 'Please enter a valid email address.' }

  const [local, domain] = lower.split('@')

  if (!domain || !domain.includes('.')) return { ok: false, msg: 'Email domain looks invalid.' }

  // Check TLD length — must be 2–10 chars
  const tld = domain.split('.').pop()
  if (tld.length < 2 || tld.length > 10) return { ok: false, msg: 'Email TLD looks invalid.' }

  if (DISPOSABLE.has(domain)) return { ok: false, msg: 'Disposable email addresses are not accepted.' }

  if (LEGIT.has(domain)) return { ok: true, msg: '' }

  // Suspicious local-part checks
  if (SUSPICIOUS_LOCAL.test(local)) return { ok: false, msg: 'Please use your real email address.' }
  if (REPEATED_CHARS.test(local))   return { ok: false, msg: 'Email address looks invalid.' }
  if (NUMBERS_ONLY.test(local))     return { ok: false, msg: 'Email address looks invalid.' }

  // Local part too short
  if (local.length < 2) return { ok: false, msg: 'Email address looks too short.' }

  return { ok: true, msg: '' }
}
// ──────────────────────────────────────────────────────────────────────────────

const TYPES = ['Web Application', 'SaaS Platform', 'E-commerce', 'AI Workflow', 'Startup MVP', 'Other']

export default function Contact() {
  const { T } = useTheme()
  const [ref, inView] = useInView()
  const formRef = useRef(null)
  const [form, setForm]       = useState({ name: '', email: '', type: '', message: '' })
  const [status, setStatus]   = useState('idle') // idle | sending | sent | error
  const [emailErr, setEmailErr] = useState('')    // inline email error message

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  // Validate on blur
  const handleEmailBlur = () => {
    if (!form.email) return
    const { ok, msg } = validateEmail(form.email)
    setEmailErr(ok ? '' : msg)
  }

  // Clear error while typing
  const handleEmailChange = (v) => {
    set('email', v)
    if (emailErr) setEmailErr('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status !== 'idle') return

    // Final validation gate before sending
    const { ok, msg } = validateEmail(form.email)
    if (!ok) { setEmailErr(msg); return }

    setStatus('sending')
    try {
      await emailjs.send(
        EJS_SERVICE_ID,
        EJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          project_type: form.type || 'Not specified',
          message:      form.message,
          reply_to:     form.email,
        },
        EJS_PUBLIC_KEY
      )
      setStatus('sent')
      setForm({ name: '', email: '', type: '', message: '' })
      setEmailErr('')
      setTimeout(() => setStatus('idle'), 5000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const inputStyle = {
    width: '100%', background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: '12px', padding: '13px 18px',
    color: T.text, fontSize: '15px',
    fontFamily: "'DM Sans',sans-serif", outline: 'none',
    boxSizing: 'border-box', transition: 'border-color .3s, background .3s',
  }

  const btnBg = status === 'sent'
    ? 'linear-gradient(135deg,#4ade80,#22c55e)'
    : status === 'error'
    ? 'linear-gradient(135deg,#f87171,#ef4444)'
    : T.gradBtn

  const btnShadow = status === 'sent'
    ? '0 0 28px rgba(74,222,128,.35)'
    : status === 'error'
    ? '0 0 28px rgba(248,113,113,.35)'
    : `0 0 28px ${T.coral}40`

  return (
    <section id="contact" style={{ padding: '7rem 2rem', background: T.bg0, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', bottom: '-100px', left: '50%', transform: 'translateX(-50%)', width: '650px', height: '380px', borderRadius: '50%', background: `radial-gradient(circle,${T.coral}09 0%,transparent 70%)`, filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '10%', right: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: `radial-gradient(circle,${T.mint}07 0%,transparent 70%)`, filter: 'blur(50px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '720px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3.5rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: 'all .7s ease' }}>
          <SectionLabel>Get In Touch</SectionLabel>
          <SectionHeading center>Let's Build Something <GradText>Meaningful</GradText></SectionHeading>
          <p style={{ fontSize: '16px', color: T.textMid, lineHeight: 1.85, maxWidth: '480px', margin: '0 auto' }}>
            Startup, business, or organization? Tell us about your project and let's create something great together.
          </p>
        </div>

        {/* Info row */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem', opacity: inView ? 1 : 0, transition: 'all .7s .1s ease' }}>
          {[
            { icon: '📧', label: '632solutions.co@gmail.com' },
            { icon: '💬', label: 'Response within 24hrs' },
            { icon: '🌏', label: 'Available Worldwide' },
          ].map(c => (
            <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: T.surface, border: `1px solid ${T.border}`, borderRadius: '100px', padding: '8px 18px', fontSize: '13px', color: T.textMid, fontFamily: "'DM Sans',sans-serif" }}>
              <span>{c.icon}</span>{c.label}
            </div>
          ))}
        </div>

        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: 'all .7s .2s ease' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input
              required value={form.name}
              onChange={e => set('name', e.target.value)}
              placeholder="Your name" style={inputStyle}
              onFocus={e => { e.target.style.borderColor = T.coral; e.target.style.background = T.surfaceHov; }}
              onBlur={e =>  { e.target.style.borderColor = T.border; e.target.style.background = T.surface; }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <input
                required type="email" value={form.email}
                onChange={e => handleEmailChange(e.target.value)}
                onBlur={handleEmailBlur}
                placeholder="Email address"
                style={{ ...inputStyle, borderColor: emailErr ? '#f87171' : T.border }}
                onFocus={e => { e.target.style.borderColor = emailErr ? '#f87171' : T.coral; e.target.style.background = T.surfaceHov; }} />
              {emailErr && (
                <span style={{ fontSize: '11.5px', color: '#f87171', fontFamily: "'DM Mono',monospace", paddingLeft: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span>⚠</span> {emailErr}
                </span>
              )}
            </div>
          </div>

          {/* Project type pills */}
          <div>
            <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: T.textDim, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Project Type</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
              {TYPES.map(t => (
                <button key={t} type="button" onClick={() => set('type', t)} style={{
                  background: form.type === t ? `${T.coral}18` : T.surface,
                  border: `1px solid ${form.type === t ? `${T.coral}50` : T.border}`,
                  color: form.type === t ? T.coral : T.textDim,
                  padding: '7px 16px', borderRadius: '100px', fontSize: '12px',
                  fontFamily: "'DM Mono',monospace", cursor: 'pointer', transition: 'all .2s',
                }}>{t}</button>
              ))}
            </div>
          </div>

          <textarea
            required rows={5} value={form.message}
            onChange={e => set('message', e.target.value)}
            placeholder="Tell us about your project — scope, timeline, goals..."
            style={{ ...inputStyle, resize: 'vertical', minHeight: '130px' }}
            onFocus={e => { e.target.style.borderColor = T.coral; e.target.style.background = T.surfaceHov; }}
            onBlur={e =>  { e.target.style.borderColor = T.border; e.target.style.background = T.surface; }} />

          <button type="submit" disabled={status !== 'idle'} style={{
            background: btnBg, color: '#fff', border: 'none',
            padding: '15px 32px', borderRadius: '100px',
            fontSize: '15px', fontWeight: 700,
            cursor: status !== 'idle' ? 'not-allowed' : 'pointer',
            fontFamily: "'DM Sans',sans-serif", transition: 'all .4s ease',
            boxShadow: btnShadow,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          }}
            onMouseEnter={e => { if (status === 'idle') { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 36px ${T.mint}55`; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = btnShadow; }}>
            {status === 'idle'    && 'Send Message →'}
            {status === 'sending' && <>
              <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(255,255,255,.35)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .7s linear infinite' }} />
              Sending...
            </>}
            {status === 'sent'  && '✓ Message sent! We\'ll be in touch soon.'}
            {status === 'error' && '✗ Something went wrong. Please try again.'}
          </button>
        </form>
      </div>

      <style>{`
        input::placeholder, textarea::placeholder { color: ${T.textDim}; }
        @keyframes spin { to { transform: rotate(360deg) } }
        @media(max-width:600px) { form > div:first-child { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}