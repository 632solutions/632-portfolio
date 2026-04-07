import { useEffect, useRef } from 'react'
import { TEAM } from '../data.js'
import { useTheme, GradText } from '../hooks.jsx'

function ParticleCanvas({ T }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    const pts = []

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 70; i++) {
      pts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + .3,
        dx: (Math.random() - .5) * .4,
        dy: (Math.random() - .5) * .4,
        alpha: Math.random() * .4 + .08,
        isCoral: Math.random() > .5,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pts.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.isCoral ? `rgba(255,107,107,${p.alpha})` : `rgba(78,205,196,${p.alpha})`
        ctx.fill()
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 115) {
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(255,107,107,${.06 * (1 - d / 115)})`
            ctx.lineWidth = .5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: .55 }} />
}

const AVATAR_POS = [
  { top: '4%',  left: '26%', size: 88 },
  { top: '7%',  left: '64%', size: 72 },
  { top: '36%', left: '8%',  size: 76 },
  { top: '38%', left: '52%', size: 96 },
  { top: '68%', left: '22%', size: 70 },
  { top: '65%', left: '68%', size: 82 },
]

export default function Hero({ scrollTo }) {
  const { T, isDark } = useTheme()

  return (
    <section id="home" style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', background: T.bg0, overflow: 'hidden' }}>
      <ParticleCanvas T={T} />

      {/* Ambient blobs */}
      <div style={{ position: 'absolute', top: '8%', right: '8%', width: '500px', height: '500px', borderRadius: '50%', background: `radial-gradient(circle,${T.coral}0e 0%,transparent 70%)`, filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '8%', left: '4%', width: '420px', height: '420px', borderRadius: '50%', background: `radial-gradient(circle,${T.mint}0a 0%,transparent 70%)`, filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '6rem 2rem 4rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* LEFT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>

            <div style={{ animation: 'hUp .7s ease both' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: `${T.coral}14`, border: `1px solid ${T.coral}30`,
                color: T.coral, padding: '6px 16px', borderRadius: '100px',
                fontSize: '11.5px', fontFamily: "'DM Mono',monospace", letterSpacing: '.07em',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', animation: 'blink 2s infinite', flexShrink: 0 }} />
                AVAILABLE FOR NEW PROJECTS
              </span>
            </div>

            <div style={{ animation: 'hUp .7s .1s ease both' }}>
              <h1 style={{ margin: 0, fontFamily: "'Syne',sans-serif", fontWeight: 800, lineHeight: 1.05, color: T.text, fontSize: 'clamp(28px, 4vw, 56px)' }}>
                Engineering<br />
                <GradText>Web Solutions</GradText><br />
                That Are Fast, Scalable, and User-Focused
              </h1>
            </div>

            <div style={{ animation: 'hUp .7s .2s ease both' }}>
              <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.85, color: T.textMid, maxWidth: '460px' }}>
                <strong style={{ color: T.text, fontFamily: "'Syne',sans-serif" }}>6:32 Solutions</strong> — A complete web design and development team building scalable, high-performance solutions—from idea to deployment.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', animation: 'hUp .7s .3s ease both' }}>
              <button onClick={() => scrollTo('contact')} style={{
                background: T.gradBtn, color: '#fff', border: 'none',
                padding: '13px 30px', borderRadius: '100px', fontSize: '15px', fontWeight: 700,
                cursor: 'pointer', fontFamily: "'DM Sans',sans-serif",
                boxShadow: `0 0 32px ${T.coral}44`, transition: 'all .3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 12px 44px ${T.mint}55`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 0 32px ${T.coral}44`; }}>
                Start a Project →
              </button>
              <button onClick={() => scrollTo('team')} style={{
                background: 'transparent', color: T.textMid,
                border: `1px solid ${T.border}`, padding: '13px 30px',
                borderRadius: '100px', fontSize: '15px', fontWeight: 600,
                cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", transition: 'all .3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = T.mint; e.currentTarget.style.color = T.mint; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textMid; }}>
                Meet the Team
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', animation: 'hUp .7s .4s ease both', paddingTop: '0.5rem' }}>
              {[['6+','Project Delivery Rate'],['7','Disciplines'],['20+','Technologies'],['100%','Full-Cycle']].map(([n, l]) => (
                <div key={l}>
                  <div style={{
                    fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '26px',
                    backgroundImage: T.grad,
                    WebkitBackgroundClip: 'text', backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent', color: 'transparent',
                    display: 'inline-block',
                  }}>{n}</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: '10px', color: T.textDim, letterSpacing: '.1em', textTransform: 'uppercase', marginTop: '2px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — avatar constellation */}
          <div style={{ position: 'relative', height: '480px' }} className="hero-const">
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              {[['36%','7%','68%','10%'],['68%','10%','55%','41%'],['10%','38%','36%','7%'],['55%','41%','76%','67%'],['29%','70%','55%','41%'],['76%','67%','10%','38%']].map(([x1,y1,x2,y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke={i % 2 === 0 ? `${T.coral}20` : `${T.mint}18`}
                  strokeWidth="1" strokeDasharray="5 5" />
              ))}
            </svg>
            {TEAM.map((m, i) => {
              const p = AVATAR_POS[i]
              const col = isDark ? m.colorDark : m.colorLight
              return (
                <div key={m.id} style={{
                  position: 'absolute', top: p.top, left: p.left,
                  width: `${p.size}px`, height: `${p.size}px`,
                  borderRadius: '50%', overflow: 'hidden',
                  border: `2.5px solid ${col}55`,
                  boxShadow: `0 0 20px ${col}28`,
                  animation: `float${i % 3} ${3.2 + i * .4}s ease-in-out infinite`,
                  transition: 'all .3s', cursor: 'pointer',
                }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 32px ${col}66`; e.currentTarget.style.transform = 'scale(1.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 0 20px ${col}28`; e.currentTarget.style.transform = 'none'; }}>
                  <img src={m.avatar} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: .4, animation: 'bounce 2.5s infinite' }}>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: '9px', letterSpacing: '.15em', color: T.textDim, textTransform: 'uppercase' }}>scroll</div>
        <div style={{ width: '22px', height: '36px', border: `1.5px solid ${T.textDim}`, borderRadius: '11px', display: 'flex', justifyContent: 'center', paddingTop: '5px' }}>
          <div style={{ width: '3px', height: '7px', background: T.coral, borderRadius: '2px', animation: 'sdot 2s infinite' }} />
        </div>
      </div>

      <style>{`
        @keyframes hUp    { from{opacity:0;transform:translateY(26px)}   to{opacity:1;transform:translateY(0)} }
        @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes float0 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-13px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-8px)}  }
        @keyframes float2 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-17px)} }
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(6px)} }
        @keyframes sdot   { 0%{opacity:1;transform:translateY(0)} 100%{opacity:0;transform:translateY(10px)} }
        @media(max-width:768px){ .hero-const{display:none} }
      `}</style>
    </section>
  )
}