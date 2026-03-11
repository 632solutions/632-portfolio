import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../data.js'
import { useTheme } from '../hooks.jsx'

// NavLink — underline handled via inline div, no ::after CSS needed
function NavLink({ label, active, onClick, T }) {
  const [hovered, setHovered] = useState(false)
  const showLine = active || hovered
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', background: 'none', border: 'none', cursor: 'pointer',
        fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: '14px',
        textTransform: 'capitalize', letterSpacing: '.03em',
        padding: '4px 0 6px', color: active ? T.coral : hovered ? T.text : T.textMid,
        transition: 'color .3s',
      }}>
      {label}
      {/* Inline underline bar — fully reactive to T.grad */}
      <span style={{
        position: 'absolute', bottom: 0, left: 0,
        height: '2px', borderRadius: '2px',
        background: T.grad,
        width: showLine ? '100%' : '0%',
        transition: 'width .35s cubic-bezier(.4,0,.2,1)',
        display: 'block',
      }} />
    </button>
  )
}

export default function Navbar({ scrollTo, activeSection }) {
  const { T, isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobile] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <style>{`
        @keyframes navDown  { from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes linkFade { from{opacity:0;transform:translateX(16px)}  to{opacity:1;transform:translateX(0)} }
        .toggle-pill { width:42px;height:24px;border-radius:12px;border:none;cursor:pointer;position:relative;transition:background .35s ease; }
        .toggle-knob { position:absolute;top:3px;width:18px;height:18px;border-radius:50%;transition:left .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s,background .3s; }
        @media(max-width:768px){ .nb-desktop{display:none!important} .nb-hamburger{display:flex!important} }
      `}</style>

      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? T.navBg : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? `1px solid ${T.border}` : '1px solid transparent',
        padding: scrolled ? '11px 0' : '20px 0',
        transition: 'all .4s ease',
        animation: 'navDown .6s ease',
      }}>
        <nav style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <button onClick={() => scrollTo('home')} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '22px',
            backgroundImage: T.grad, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent',
            transition: 'opacity .2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            6:32
          </button>

          {/* Desktop nav */}
          <div className="nb-desktop" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {NAV_LINKS.map(s => (
              <NavLink key={s} label={s} active={activeSection === s} onClick={() => scrollTo(s)} T={T} />
            ))}

            {/* Dark/Light Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', color: T.textDim, fontFamily: "'DM Mono',monospace" }}>
                {isDark ? '🌙' : '☀️'}
              </span>
              <button onClick={toggle} className="toggle-pill" style={{ background: isDark ? `${T.coral}55` : `${T.mint}55` }} aria-label="Toggle theme">
                <span className="toggle-knob" style={{ left: isDark ? '3px' : '21px', background: isDark ? T.coral : T.mint, boxShadow: isDark ? `0 0 6px ${T.coral}` : `0 0 6px ${T.mint}` }} />
              </button>
            </div>

            <button onClick={() => scrollTo('contact')} style={{
              background: T.gradBtn, color: '#fff', border: 'none',
              padding: '9px 24px', borderRadius: '100px', fontSize: '13px',
              fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif",
              boxShadow: `0 0 22px ${T.coral}44`, transition: 'all .3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 6px 32px ${T.mint}55`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 0 22px ${T.coral}44`; }}>
              Hire Us
            </button>
          </div>

          {/* Mobile right: toggle + hamburger */}
          <div style={{ display: 'none', alignItems: 'center', gap: '12px' }} className="nb-hamburger">
            <button onClick={toggle} className="toggle-pill" style={{ background: isDark ? `${T.coral}55` : `${T.mint}55` }} aria-label="Toggle theme">
              <span className="toggle-knob" style={{ left: isDark ? '3px' : '21px', background: isDark ? T.coral : T.mint, boxShadow: isDark ? `0 0 6px ${T.coral}` : `0 0 6px ${T.mint}` }} />
            </button>
            <button onClick={() => setMobile(!mobileOpen)} style={{
              background: 'none', border: `1px solid ${T.border}`, borderRadius: '10px',
              padding: '9px', cursor: 'pointer', color: T.text,
              display: 'flex', flexDirection: 'column', gap: '5px',
            }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: 'block', width: '20px', height: '2px',
                  background: 'currentColor', borderRadius: '2px', transition: 'all .3s',
                  transform: mobileOpen && i===0 ? 'translateY(7px) rotate(45deg)' : mobileOpen && i===2 ? 'translateY(-7px) rotate(-45deg)' : 'none',
                  opacity: mobileOpen && i===1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay */}
      {mobileOpen && (
        <div onClick={() => setMobile(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', zIndex: 150, backdropFilter: 'blur(4px)' }} />
      )}

      {/* Mobile Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '280px', zIndex: 200,
        background: T.bg1, borderLeft: `1px solid ${T.border}`,
        display: 'flex', flexDirection: 'column', padding: '5rem 1.5rem 2rem',
        transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform .35s cubic-bezier(.4,0,.2,1)',
        boxShadow: mobileOpen ? `-20px 0 50px ${T.shadow}` : 'none',
      }}>
        <button onClick={() => setMobile(false)} style={{
          position: 'absolute', top: '1.4rem', right: '1.4rem',
          background: T.surface, border: 'none', color: T.text,
          width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', fontSize: '15px',
        }}>✕</button>

        <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: `1px solid ${T.border}` }}>
          <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '20px', backgroundImage: T.grad, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent', display: 'inline-block' }}>6:32 Solutions</p>
          <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '10px', color: T.textDim, letterSpacing: '.08em', marginTop: '4px' }}>// Full-cycle dev team</p>
        </div>

        {NAV_LINKS.map((s, i) => (
          <button key={s} onClick={() => { scrollTo(s); setMobile(false); }}
            style={{
              background: activeSection === s ? `${T.coral}12` : 'transparent',
              border: `1px solid ${activeSection === s ? `${T.coral}30` : 'transparent'}`,
              borderRadius: '10px', padding: '12px 14px', textAlign: 'left',
              fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: '16px',
              color: activeSection === s ? T.coral : T.textMid,
              cursor: 'pointer', textTransform: 'capitalize', marginBottom: '4px',
              transition: 'all .2s',
              animation: mobileOpen ? `linkFade .3s ${i * .05}s ease both` : 'none',
            }}>
            {activeSection === s && <span style={{ color: T.mint, marginRight: '8px' }}>▸</span>}
            {s}
          </button>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: `1px solid ${T.border}` }}>
          <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '10px', color: T.textDim, letterSpacing: '.1em', textTransform: 'uppercase' }}>© 2025 6:32 Solutions</p>
        </div>
      </div>
    </>
  )
}