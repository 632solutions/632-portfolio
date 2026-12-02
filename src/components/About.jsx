import { useTheme, useInView, SectionLabel, SectionHeading, GradText, Tag } from '../hooks.jsx'

const PILLARS = [
  { icon: '🎯', title: 'Goal-Driven',   desc: "Every decision aligns with your business objectives, not just technical preferences." },
  { icon: '🔄', title: 'Agile Process', desc: "Weekly sprints with transparent updates so you're never in the dark." },
  { icon: '🛡️', title: 'Quality First', desc: "Rigorous QA at every stage — nothing ships until it meets our standards." },
  { icon: '🤝', title: 'True Partners', desc: "We're invested in your success long after the project goes live." },
]

export default function About() {
  const { T } = useTheme()
  const [ref, inView] = useInView()

  return (
    <section id="about" style={{ padding: '7rem 2rem', background: T.bg1, position: 'relative', overflow: 'hidden' }}>
      {/* ambient */}
      <div style={{ position: 'absolute', top: '-60px', right: '-100px', width: '460px', height: '460px', borderRadius: '50%', background: `radial-gradient(circle,${T.coral}08 0%,transparent 70%)`, filter: 'blur(50px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-60px', left: '-80px', width: '380px', height: '380px', borderRadius: '50%', background: `radial-gradient(circle,${T.mint}07 0%,transparent 70%)`, filter: 'blur(50px)', pointerEvents: 'none' }} />

      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

          {/* Left */}
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-40px)', transition: 'all .8s ease' }}>
            <SectionLabel>About Us</SectionLabel>
            <SectionHeading>One Team.<br /><GradText>Complete Solution.</GradText></SectionHeading>
            <p style={{ fontSize: '16px', color: T.textMid, lineHeight: 1.9, marginBottom: '1.4rem' }}>
              <strong style={{ color: T.coral }}>6:32 Solutions</strong> is a dedicated web design and development team focused on building modern, scalable, and high-performing web solutions for businesses and startups.
            </p>
            <p style={{ fontSize: '16px', color: T.textMid, lineHeight: 1.9, marginBottom: '1.4rem' }}>We combine thoughtful UI/UX design with solid frontend and backend engineering to create websites, web applications, and systems that are fast, reliable, and aligned with real business needs.
            </p>
            <p style={{ fontSize: '16px', color: T.textMid, lineHeight: 1.9, marginBottom: '2rem' }}>From initial concept and interface design to development, testing, and deployment, we operate as a unified team—delivering complete solutions without the need to coordinate multiple freelancers.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {['Full-Cycle Dev', 'Agile Process', 'On-Time Delivery', 'Startup Friendly', 'AI-Ready'].map((t, i) => (
                <Tag key={t} accent={i % 2 === 0 ? 'coral' : 'mint'}>{t}</Tag>
              ))}
            </div>
          </div>

          {/* Right pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(40px)', transition: 'all .8s .18s ease' }}>
            {PILLARS.map((c) => (
              <div key={c.title}
                style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '1.6rem', transition: 'all .3s ease', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.background = T.surfaceHov; e.currentTarget.style.borderColor = T.borderHov; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 16px 40px ${T.shadow}`; }}
                onMouseLeave={e => { e.currentTarget.style.background = T.surface; e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ fontSize: '28px', marginBottom: '0.8rem' }}>{c.icon}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '15px', color: T.text, marginBottom: '0.5rem' }}>{c.title}</div>
                <div style={{ fontSize: '13px', color: T.textDim, lineHeight: 1.75 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}