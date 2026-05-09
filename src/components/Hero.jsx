import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const roles = [
  'Digital Marketing Specialist',
  'Growth Hacker',
  'Brand Strategist',
  'E-commerce Expert',
  'Web3 Community Builder',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [photoMode, setPhotoMode] = useState('web3') // 'web3' | 'professional'
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = roles[roleIndex]
    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeoutRef.current)
  }, [displayed, deleting, roleIndex])

  const isWeb3 = photoMode === 'web3'

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 2rem 4rem',
        position: 'relative',
        overflow: 'hidden',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div className="scan-line" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) auto',
          gap: '4rem',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {/* LEFT: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}
          >
            <span className="tag">⬡ Available for Web3 Roles</span>
            <span className="hex-badge">Bandung, ID</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 700,
              lineHeight: 1.0,
              color: 'white',
              marginBottom: '0.25rem',
              position: 'relative',
            }}
          >
            <span className="glitch" data-text="TRULLY" style={{ display: 'block' }}>TRULLY</span>
            <span style={{ color: 'var(--cyan)' }}>ANANDA</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: 'clamp(0.85rem, 2vw, 1.1rem)',
              color: 'var(--text-dim)',
              marginBottom: '2rem',
              height: '2rem',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--orange)', marginRight: '8px' }}>▸</span>
            <span>{displayed}</span>
            <span className="cursor" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{ maxWidth: '520px', color: 'var(--text)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}
          >
            Business-minded creative with dual background in{' '}
            <span style={{ color: 'var(--cyan)' }}>Information Systems</span> &{' '}
            <span style={{ color: 'var(--cyan)' }}>Management</span>. Proven track
            record in digital marketing, brand development, and e-commerce growth.
            Ready to scale Web3 communities and drive on-chain adoption.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}
          >
            {[
              { value: '4+', label: 'Years Exp.' },
              { value: '3.70', label: 'Master GPA' },
              { value: '2026', label: 'JFW Speaker' },
              { value: '∞', label: 'Growth Mindset' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--cyan)', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <a href="#contact" className="btn-primary">Hire Me</a>
            <a href="#experience" className="btn-outline">View Work</a>
            <a
              href="mailto:trully.ananda@gmail.com"
              style={{
                fontFamily: 'var(--font-head)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                color: 'var(--text-dim)',
                textDecoration: 'none',
                alignSelf: 'center',
                borderBottom: '1px solid var(--text-dim)',
                paddingBottom: '2px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--cyan)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-dim)')}
            >
              trully.ananda@gmail.com
            </a>
          </motion.div>
        </div>

        {/* RIGHT: Photo with toggle */}
        <motion.div
          className="hide-mobile"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            position: 'relative',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {/* Toggle buttons */}
          <div
            style={{
              display: 'flex',
              background: 'rgba(0,0,0,0.5)',
              border: '1px solid var(--border)',
              borderRadius: '3px',
              overflow: 'hidden',
              width: '260px',
            }}
          >
            {[
              { id: 'web3', label: '⬡  Web3' },
              { id: 'professional', label: '👤  Professional' },
            ].map((btn) => {
              const isActive = photoMode === btn.id
              const activeColor = btn.id === 'web3' ? '#cc44ff' : 'var(--orange)'
              return (
                <button
                  key={btn.id}
                  onClick={() => setPhotoMode(btn.id)}
                  style={{
                    flex: 1,
                    padding: '9px 0',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-head)',
                    fontSize: '0.62rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s',
                    background: isActive ? activeColor : 'transparent',
                    color: isActive ? 'white' : 'var(--text-dim)',
                    fontWeight: isActive ? 700 : 400,
                    boxShadow: isActive ? `0 0 14px ${activeColor}55` : 'none',
                  }}
                >
                  {btn.label}
                </button>
              )
            })}
          </div>

          {/* Photo frame */}
          <div style={{ position: 'relative', width: '260px', height: '300px' }}>
            {/* Rotating outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: '-16px',
                border: '1px solid transparent',
                borderTop: `1px solid ${isWeb3 ? '#cc44ff' : 'var(--cyan)'}`,
                borderRight: `1px solid ${isWeb3 ? 'var(--cyan)' : 'var(--orange)'}`,
                borderRadius: '50%',
                transition: 'border-color 0.5s',
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: '-28px',
                border: '1px solid transparent',
                borderBottom: `1px solid ${isWeb3 ? 'rgba(204,68,255,0.3)' : 'rgba(0,217,255,0.3)'}`,
                borderLeft: `1px solid ${isWeb3 ? 'rgba(0,217,255,0.3)' : 'rgba(255,107,53,0.3)'}`,
                borderRadius: '50%',
                transition: 'border-color 0.5s',
              }}
            />

            {/* Image container */}
            <div
              style={{
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                borderRadius: '4px',
                border: `2px solid ${isWeb3 ? 'rgba(204,68,255,0.5)' : 'rgba(0,217,255,0.3)'}`,
                boxShadow: isWeb3
                  ? '0 0 30px rgba(204,68,255,0.25), 0 0 60px rgba(0,217,255,0.08), 0 20px 60px rgba(0,0,0,0.6)'
                  : '0 0 40px rgba(0,217,255,0.15), 0 20px 60px rgba(0,0,0,0.5)',
                position: 'relative',
                transition: 'border-color 0.5s, box-shadow 0.5s',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={photoMode}
                  src={isWeb3 ? '/trully_NFT.jpg' : '/trully.jpeg'}
                  alt={isWeb3 ? 'Trully Web3 Avatar' : 'Trully Ananda Professional'}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                />
              </AnimatePresence>

              {/* Gradient overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(3,11,20,0.5) 0%, transparent 50%)',
                  pointerEvents: 'none',
                }}
              />

              {/* CRT scanlines overlay (web3 mode only) */}
              {isWeb3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,217,255,0.04) 3px, rgba(0,217,255,0.04) 4px)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </div>

            {/* Bottom label */}
            <div
              style={{
                position: 'absolute',
                bottom: '-22px',
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <motion.span
                key={photoMode + '-label'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '0.6rem',
                  color: isWeb3 ? '#cc44ff' : 'var(--cyan)',
                  letterSpacing: '0.15em',
                }}
              >
                {isWeb3 ? 'GENESIS #001' : 'ID_0x4E7A'}
              </motion.span>
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: isWeb3 ? '#cc44ff' : 'var(--orange)',
                  boxShadow: `0 0 8px ${isWeb3 ? '#cc44ff' : 'var(--orange)'}`,
                  animation: 'livePulse 2s infinite',
                  transition: 'background 0.4s, box-shadow 0.4s',
                }}
              />
            </div>
          </div>

          {/* Mode caption */}
          <motion.div
            key={photoMode + '-caption'}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              marginTop: '14px',
              fontFamily: 'var(--font-head)',
              fontSize: '0.58rem',
              letterSpacing: '0.2em',
              color: isWeb3 ? '#cc44ff' : 'var(--text-dim)',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            {isWeb3 ? '⬡  Web3 Identity Active' : '//  Professional Profile'}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--text-dim)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          fontFamily: 'var(--font-head)',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
      </motion.div>

      <style>{`
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </section>
  )
}