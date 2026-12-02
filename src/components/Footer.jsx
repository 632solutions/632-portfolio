import { NAV_LINKS, SOCIAL_LINKS } from '../data.js'
import { useTheme } from '../hooks.jsx'

export default function Footer({ scrollTo }) {
  const { T } = useTheme()

  return (
    <footer style={{ background: T.bg0, borderTop: `1px solid ${T.border}`, padding: '3rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>

          <div>
            <button onClick={() => scrollTo('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '26px', backgroundImage: T.grad, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent', display: 'inline-block', marginBottom: '6px' }}>
              6:32 Solutions
            </button>
            <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: T.textDim, letterSpacing: '.08em' }}>Engineering Web Solutions That Are Fast, <br />Scalable, and User-Focused</p>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {NAV_LINKS.map(s => (
              <button key={s} onClick={() => scrollTo(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", fontSize: '13px', color: T.textDim, textTransform: 'capitalize', transition: 'color .25s' }}
                onMouseEnter={e => e.currentTarget.style.color = T.coral}
                onMouseLeave={e => e.currentTarget.style.color = T.textDim}>{s}</button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '.75rem' }}>
            {Object.entries(SOCIAL_LINKS).map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '8px', padding: '8px 14px', fontFamily: "'DM Mono',monospace", fontSize: '11px', color: T.textDim, textDecoration: 'none', transition: 'all .25s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = T.mint; e.currentTarget.style.color = T.mint; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textDim; }}>
                {name}
              </a>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: '1.5rem', borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: T.textDim, letterSpacing: '.06em' }}>© 2025 6:32 Solutions. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', animation: 'blink 2s infinite', display: 'inline-block' }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: T.textDim }}>All systems operational</span>
          </div>
        </div>
      </div>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </footer>
  )
}