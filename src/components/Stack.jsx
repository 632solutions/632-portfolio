import { useState } from 'react'
import { STACK } from '../data.js'
import { useTheme, useInView, SectionLabel, SectionHeading, GradText } from '../hooks.jsx'

const CAT_ICONS = { Frontend: '🖥️', Backend: '⚙️', Frameworks: '🧱', Database: '🗄️', Tools: '🛠️' }

export default function Stack() {
  const { T } = useTheme()
  const [ref, inView] = useInView()
  const [active, setActive] = useState('Frontend')

  return (
    <section id="stack" style={{ padding: '7rem 2rem', background: T.bg0, position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg,transparent,${T.mint}40,transparent)` }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: 'all .7s ease' }}>
          <SectionLabel>Technologies</SectionLabel>
          <SectionHeading center>Our <GradText>Tech Stack</GradText></SectionHeading>
          <p style={{ fontSize: '16px', color: T.textMid, maxWidth: '420px', margin: '0 auto', lineHeight: 1.85 }}>
            Industry-standard tools carefully chosen for each layer of the stack.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {Object.keys(STACK).map(cat => (
            <button key={cat} onClick={() => setActive(cat)} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: active === cat ? T.gradBtn : T.surface,
              border: `1px solid ${active === cat ? 'transparent' : T.border}`,
              color: active === cat ? '#fff' : T.textMid,
              padding: '8px 20px', borderRadius: '100px', fontSize: '13px', fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", transition: 'all .3s',
              boxShadow: active === cat ? `0 0 22px ${T.coral}44` : 'none',
            }}>
              <span>{CAT_ICONS[cat]}</span>{cat}
            </button>
          ))}
        </div>

        {/* Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem', justifyContent: 'center', minHeight: '80px' }}>
          {STACK[active].map((tech, i) => (
            <span key={tech + active} style={{
              background: T.surface, border: `1px solid ${T.mint}28`,
              color: T.text, padding: '10px 22px', borderRadius: '100px',
              fontSize: '14px', fontFamily: "'DM Mono',monospace",
              animation: `chipIn .4s ${i * .05}s ease both`,
              transition: 'all .3s', cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = `${T.mint}12`; e.currentTarget.style.borderColor = T.mint; e.currentTarget.style.color = T.mint; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.surface; e.currentTarget.style.borderColor = `${T.mint}28`; e.currentTarget.style.color = T.text; e.currentTarget.style.transform = 'none'; }}>
              {tech}
            </span>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontFamily: "'DM Mono',monospace", fontSize: '11px', color: T.textDim, letterSpacing: '.1em' }}>
          {STACK[active].length} technologies in {active.toLowerCase()}
        </p>
      </div>

      <style>{`@keyframes chipIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}`}</style>
    </section>
  )
}