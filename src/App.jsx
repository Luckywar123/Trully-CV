import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Contact from './components/Contact'

const navItems = ['hero', 'experience', 'skills', 'achievements', 'contact']
const navLabels = {
  hero: 'Home',
  experience: 'Experience',
  skills: 'Skills',
  achievements: 'Awards',
  contact: 'Contact',
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      // Update active section
      const sections = navItems.map((id) => document.getElementById(id))
      const current = sections.reduce((acc, sec) => {
        if (sec && sec.getBoundingClientRect().top <= 120) return sec.id
        return acc
      }, 'hero')
      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Animated bg */}
      <div className="grid-bg" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Navbar */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.3s',
          background: scrolled
            ? 'rgba(3, 11, 20, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Logo */}
          <motion.a
            href="#hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'white',
              textDecoration: 'none',
              letterSpacing: '0.12em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ color: 'var(--cyan)' }}>⬡</span>
            TRULLY
            <span style={{ color: 'var(--orange)', fontSize: '0.6rem', letterSpacing: '0.2em' }}>
              .DEV
            </span>
          </motion.a>

          {/* Desktop nav */}
          <div
            style={{
              display: 'flex',
              gap: '2rem',
              alignItems: 'center',
            }}
            className="hide-mobile"
          >
            {navItems.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: active === id ? 'var(--cyan)' : 'var(--text-dim)',
                  transition: 'color 0.3s',
                  position: 'relative',
                  paddingBottom: '4px',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--cyan)')}
                onMouseLeave={(e) => {
                  if (active !== id) e.target.style.color = 'var(--text-dim)'
                }}
              >
                {navLabels[id]}
                {active === id && (
                  <motion.div
                    layoutId="navIndicator"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '1px',
                      background: 'var(--cyan)',
                    }}
                  />
                )}
              </a>
            ))}
            <a href="mailto:trully.ananda@gmail.com" className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.7rem' }}>
              Hire Me
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="hide-desktop"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: '1px solid var(--border)',
              color: 'var(--cyan)',
              padding: '8px 12px',
              cursor: 'pointer',
              fontFamily: 'var(--font-head)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              borderRadius: '2px',
            }}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{
                overflow: 'hidden',
                background: 'rgba(3, 11, 20, 0.98)',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {navItems.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontFamily: 'var(--font-head)',
                      fontSize: '0.85rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      color: active === id ? 'var(--cyan)' : 'var(--text)',
                      padding: '0.5rem 0',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {active === id ? '▸ ' : '  '}{navLabels[id]}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Sections */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <div style={{ maxWidth: '100%' }}>
          <Experience />
          <div className="divider" style={{ maxWidth: '1100px', margin: '0 auto' }} />
          <Skills />
          <div className="divider" style={{ maxWidth: '1100px', margin: '0 auto' }} />
          <Achievements />
          <Contact />
        </div>
      </main>
    </div>
  )
}
