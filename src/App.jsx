import { useState, useEffect, useRef } from 'react'
import { NAV_LINKS, DARK, LIGHT } from './data.js'
import { ThemeProvider } from './hooks.jsx'
import Navbar   from './components/Navbar.jsx'
import Hero     from './components/Hero.jsx'
import About    from './components/About.jsx'
import Team     from './components/Team.jsx'
import Services from './components/Services.jsx'
import Stack    from './components/Stack.jsx'
import Process  from './components/Process.jsx'
import Contact  from './components/Contact.jsx'
import Footer   from './components/Footer.jsx'

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('632-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [activeSection, setActive] = useState('home')
  const isScrolling = useRef(false)
  const T = isDark ? DARK : LIGHT

  // Persist & apply theme
  useEffect(() => {
    localStorage.setItem('632-theme', isDark ? 'dark' : 'light')
    document.documentElement.style.background = T.bg0
    document.body.style.background = T.bg0
    document.body.style.color = T.text
  }, [isDark, T])

  // Track active section
  useEffect(() => {
    const observers = NAV_LINKS.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting && !isScrolling.current) setActive(id) },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    isScrolling.current = true
    setActive(id)
    el.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => { isScrolling.current = false }, 1000)
  }

  const toggle = () => setIsDark(d => !d)

  return (
    <ThemeProvider isDark={isDark} toggle={toggle}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }
        body { -webkit-font-smoothing:antialiased; transition:background .4s ease, color .4s ease; }
        ::-webkit-scrollbar       { width:5px; }
        ::-webkit-scrollbar-track { background:${T.bg0}; }
        ::-webkit-scrollbar-thumb { background:${T.scrollThumb}; border-radius:3px; }
        input::placeholder, textarea::placeholder { color:${T.textDim}; }
        /* Responsive grid overrides */
        @media(max-width:768px){
          [style*="grid-template-columns: 1fr 1fr"]:not(.keep) { grid-template-columns:1fr!important; }
          [style*="grid-template-columns: repeat(auto-fill, minmax(320px"] { grid-template-columns:1fr!important; }
          [style*="grid-template-columns: repeat(auto-fill, minmax(270px"] { grid-template-columns:1fr!important; }
          section { padding-left:1.25rem!important; padding-right:1.25rem!important; }
        }
      `}</style>

      <Navbar scrollTo={scrollTo} activeSection={activeSection} />
      <main>
        <Hero     scrollTo={scrollTo} />
        <About    />
        <Team     />
        <Services />
        <Stack    />
        <Process  />
        <Contact  />
      </main>
      <Footer scrollTo={scrollTo} />
    </ThemeProvider>
  )
}