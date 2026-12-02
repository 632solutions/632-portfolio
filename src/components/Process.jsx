import { PROCESS } from '../data.js'
import { useTheme, useInView, SectionLabel, SectionHeading, GradText } from '../hooks.jsx'

function Step({ step, index }) {
  const { T } = useTheme()
  const [ref, inView] = useInView(0.2)

  return (
    <div ref={ref} style={{
      display: 'flex', gap: '2rem', alignItems: 'flex-start',
      opacity: inView ? 1 : 0,
      transform: inView ? 'none' : `translateX(${index % 2 === 0 ? -30 : 30}px)`,
      transition: `all .65s ${index * .12}s ease`,
      padding: '.5rem 0',
    }}>
      <div style={{ flexShrink: 0, position: 'relative', zIndex: 1 }}>
        <div style={{
          width: '58px', height: '58px', borderRadius: '50%',
          background: T.gradBtn,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'DM Mono',monospace", fontWeight: 700, fontSize: '13px', color: '#fff',
          boxShadow: `0 0 20px ${T.coral}44`,
        }}>
          {step.step}
        </div>
      </div>
      <div style={{ paddingTop: '.65rem', flex: 1 }}>
        <div
          style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '14px', padding: '1.4rem 1.6rem', transition: 'all .3s' }}
          onMouseEnter={e => { e.currentTarget.style.background = T.surfaceHov; e.currentTarget.style.borderColor = T.borderHov; }}
          onMouseLeave={e => { e.currentTarget.style.background = T.surface; e.currentTarget.style.borderColor = T.border; }}>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '17px', color: T.text, margin: '0 0 .5rem' }}>{step.title}</h3>
          <p style={{ fontSize: '14px', color: T.textMid, lineHeight: 1.85, margin: 0 }}>{step.desc}</p>
        </div>
      </div>
    </div>
  )
}

export default function Process() {
  const { T } = useTheme()
  const [ref, inView] = useInView()

  return (
    <section id="process" style={{ padding: '7rem 2rem', background: T.bg1, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg,transparent,${T.coral}40,transparent)` }} />

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: 'all .7s ease' }}>
          <SectionLabel>How We Work</SectionLabel>
          <SectionHeading center>Our <GradText>Process</GradText></SectionHeading>
          <p style={{ fontSize: '16px', color: T.textMid, maxWidth: '440px', margin: '0 auto', lineHeight: 1.85 }}>
            Structured, transparent and collaborative — from first call to final deployment.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          {/* timeline line */}
          <div style={{ position: 'absolute', left: '28px', top: '29px', bottom: '29px', width: '2px', background: `linear-gradient(180deg,${T.coral},${T.mint},transparent)`, opacity: .35, borderRadius: '2px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {PROCESS.map((p, i) => <Step key={p.step} step={p} index={i} />)}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: `1px solid ${T.border}` }}>
          <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '12px', color: T.textDim, letterSpacing: '.1em', textTransform: 'uppercase' }}>Ready to start your journey?</p>
          <p style={{ fontSize: '15px', color: T.textMid, marginTop: '0.5rem' }}>
            We combine <strong style={{ color: T.coral }}>solid engineering</strong> with <strong style={{ color: T.mint }}>clear project management</strong>.
          </p>
        </div>
      </div>
    </section>
  )
}