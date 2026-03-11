import { SERVICES } from '../data.js'
import { useTheme, useInView, SectionLabel, SectionHeading, GradText } from '../hooks.jsx'

function ServiceCard({ service, index }) {
  const { T } = useTheme()
  const [ref, inView] = useInView(0.1)
  const isMint = index % 2 === 0

  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(32px)', transition: `all .6s ${index * .07}s ease` }}>
      <div
        style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '18px', padding: '2rem', height: '100%', transition: 'all .35s ease', position: 'relative', overflow: 'hidden', cursor: 'default' }}
        onMouseEnter={e => {
          e.currentTarget.style.background = isMint ? `${T.mint}0a` : `${T.coral}09`
          e.currentTarget.style.borderColor = isMint ? `${T.mint}35` : `${T.coral}35`
          e.currentTarget.style.transform = 'translateY(-5px)'
          e.currentTarget.style.boxShadow = `0 18px 45px ${T.shadow}`
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = T.surface
          e.currentTarget.style.borderColor = T.border
          e.currentTarget.style.transform = 'none'
          e.currentTarget.style.boxShadow = 'none'
        }}>
        <div style={{ position: 'absolute', top: '1rem', right: '1.2rem', fontFamily: "'DM Mono',monospace", fontSize: '11px', color: isMint ? `${T.mint}30` : `${T.coral}30`, letterSpacing: '.1em' }}>
          {String(index + 1).padStart(2,'0')}
        </div>
        <div style={{ fontSize: '34px', marginBottom: '1rem' }}>{service.icon}</div>
        <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '17px', color: T.text, margin: '0 0 .7rem' }}>{service.title}</h3>
        <p style={{ fontSize: '14px', color: T.textMid, lineHeight: 1.85, margin: 0 }}>{service.desc}</p>
      </div>
    </div>
  )
}

export default function Services() {
  const { T } = useTheme()
  const [ref, inView] = useInView()

  return (
    <section id="services" style={{ padding: '7rem 2rem', background: T.bg1, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '700px', height: '700px', borderRadius: '50%', background: `radial-gradient(circle,${T.mint}06 0%,transparent 65%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg,transparent,${T.coral}40,transparent)` }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: 'all .7s ease' }}>
          <SectionLabel>What We Build</SectionLabel>
          <SectionHeading center>Our <GradText>Services</GradText></SectionHeading>
          <p style={{ fontSize: '16px', color: T.textMid, maxWidth: '480px', margin: '0 auto', lineHeight: 1.85 }}>
            From concept to deployment — every service you need under one roof.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: '1.2rem' }}>
          {SERVICES.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}