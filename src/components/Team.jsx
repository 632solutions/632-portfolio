import { useState } from 'react'
import { TEAM } from '../data.js'
import { useTheme, useInView, SectionLabel, SectionHeading, GradText } from '../hooks.jsx'

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16)
  const g = parseInt(hex.slice(3,5),16)
  const b = parseInt(hex.slice(5,7),16)
  return `${r},${g},${b}`
}

function TeamCard({ member, index }) {
  const { T, isDark } = useTheme()
  const [ref, inView] = useInView(0.1)
  const [hovered, setHovered] = useState(false)
  const col = isDark ? member.colorDark : member.colorLight
  const rgb = hexToRgb(col)
  const getArrowColor = () => isDark ? member.colorDark : member.colorLight

  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(40px)', transition: `all .65s ${index * .09}s ease` }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => window.open(member.link, '_blank')}
        style={{
          background: hovered ? `rgba(${rgb},0.06)` : T.surface,
          border: `1px solid ${hovered ? `rgba(${rgb},0.38)` : T.border}`,
          borderRadius: '20px', padding: '2rem', height: '100%',
          transition: 'all .4s ease',
          transform: hovered ? 'translateY(-7px)' : 'none',
          boxShadow: hovered ? `0 22px 55px rgba(${rgb},0.14)` : 'none',
          position: 'relative', overflow: 'hidden', cursor: 'pointer',
        }}>

        {/* shimmer top bar */}
        <div style={{ position: 'absolute', right: 0, top: 0, margin: '20px', color: hovered ? getArrowColor() : T.text }}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg,transparent,${col},transparent)`, opacity: hovered ? 1 : 0, transition: 'opacity .4s' }} 
        />
        

        {/* bg corner glow */}
        <div style={{ position: 'absolute', top: '-24px', right: '-24px', width: '90px', height: '90px', borderRadius: '50%', background: `rgba(${rgb},0.07)`, transition: 'transform .4s', transform: hovered ? 'scale(1.6)' : 'scale(1)' }} />

        {/* Avatar */}
        <div style={{ position: 'relative', width: '110px', height: '110px', marginBottom: '1.4rem' }}>
          <div style={{ width: '110px', height: '110px', borderRadius: '50%', overflow: 'hidden', border: `3px solid rgba(${rgb},0.55)`, boxShadow: `0 0 24px rgba(${rgb},0.28)` }}>
            <img src={member.avatar} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', bottom: '5px', right: '5px', width: '16px', height: '16px', borderRadius: '50%', background: '#4ade80', border: `2.5px solid ${T.bg1}`, boxShadow: '0 0 8px #4ade80' }} />
        </div>

        {/* tag */}
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '10px', letterSpacing: '.1em', color: col, background: `rgba(${rgb},0.12)`, padding: '3px 11px', borderRadius: '100px', textTransform: 'uppercase', display: 'inline-block', marginBottom: '0.65rem' }}>
          {member.tag}
        </span>

        <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '18px', color: T.text, margin: '0 0 .2rem' }}>{member.name}</h3>
        <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: col, margin: '0 0 .85rem', letterSpacing: '.04em' }}>{member.role}</p>
        <p style={{ fontSize: '13.5px', color: T.textMid, lineHeight: 1.8, margin: '0 0 1.2rem' }}>{member.bio}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {member.skills.map(s => (
            <span key={s} style={{ fontSize: '11px', fontFamily: "'DM Mono',monospace", background: T.surface, border: `1px solid ${T.border}`, color: T.textDim, padding: '3px 10px', borderRadius: '100px' }}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Team() {
  const { T } = useTheme()
  const [ref, inView] = useInView()

  return (
    <section id="team" style={{ padding: '7rem 2rem', background: T.bg0, position: 'relative' }}>
      {/* subtle dot grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${T.coral}18 1px, transparent 1px)`, backgroundSize: '28px 28px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: 'all .7s ease' }}>
          <SectionLabel>The Team</SectionLabel>
          <SectionHeading center>Meet the <GradText>Developers</GradText></SectionHeading>
          <p style={{ fontSize: '16px', color: T.textMid, maxWidth: '500px', margin: '0 auto', lineHeight: 1.85 }}>
            Six specialists. One mission. Exceptional web solutions from end to end.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1.4rem' }}>
          {TEAM.map((m, i) => <TeamCard key={m.id} member={m} index={i} />)}
        </div>
      </div>
    </section>
  )
}