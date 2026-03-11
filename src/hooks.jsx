import { useRef, useState, useEffect, createContext, useContext } from 'react'
import { DARK, LIGHT } from './data.js'

// ─── Theme Context ─────────────────────────────────────────────────────────────
export const ThemeCtx = createContext({ T: DARK, isDark: true, toggle: () => {} })
export const useTheme = () => useContext(ThemeCtx)

// ─── useInView ─────────────────────────────────────────────────────────────────
export function useInView(threshold = 0.14) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

// ─── SectionLabel ──────────────────────────────────────────────────────────────
export function SectionLabel({ children }) {
  const { T } = useTheme()
  return (
    <p style={{
      fontFamily: "'DM Mono', monospace",
      fontSize: '11px', letterSpacing: '0.18em',
      color: T.coral, textTransform: 'uppercase',
      margin: '0 0 0.7rem',
    }}>
      {children}
    </p>
  )
}

// ─── SectionHeading ────────────────────────────────────────────────────────────
export function SectionHeading({ children, center }) {
  const { T } = useTheme()
  return (
    <h2 style={{
      fontFamily: "'Syne', sans-serif", fontWeight: 800,
      fontSize: 'clamp(30px, 4vw, 52px)', color: T.text,
      margin: '0 0 1rem', lineHeight: 1.1,
      textAlign: center ? 'center' : undefined,
    }}>
      {children}
    </h2>
  )
}

// ─── GradText ──────────────────────────────────────────────────────────────────
export function GradText({ children }) {
  const { T } = useTheme()
  return (
    <span style={{
      backgroundImage: T.grad,
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      color: 'transparent',
      display: 'inline-block',
    }}>
      {children}
    </span>
  )
}

// ─── Tag chip ──────────────────────────────────────────────────────────────────
export function Tag({ children, accent }) {
  const { T } = useTheme()
  const color = accent === 'mint' ? T.mint : T.coral
  return (
    <span style={{
      background: `${color}14`,
      border: `1px solid ${color}30`,
      color, padding: '5px 14px', borderRadius: '100px',
      fontSize: '12px', fontFamily: "'DM Mono', monospace",
    }}>
      {children}
    </span>
  )
}

// ─── ThemeProvider ─────────────────────────────────────────────────────────────
export function ThemeProvider({ isDark, toggle, children }) {
  const T = isDark ? DARK : LIGHT
  return (
    <ThemeCtx.Provider value={{ T, isDark, toggle }}>
      {children}
    </ThemeCtx.Provider>
  )
}