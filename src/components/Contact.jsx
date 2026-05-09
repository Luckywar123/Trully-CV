import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const links = [
  {
    icon: '✉',
    label: 'Email',
    value: 'trully.ananda@gmail.com',
    href: 'mailto:trully.ananda@gmail.com',
    color: 'var(--cyan)',
  },
  {
    icon: '📱',
    label: 'WhatsApp / Phone',
    value: '+62 812-7791-4656',
    href: 'tel:+6281277914656',
    color: 'var(--cyan)',
  },
  {
    icon: '🔗',
    label: 'LinkedIn',
    value: 'linkedin.com/in/trullyananda',
    href: 'https://linkedin.com/in/trullyananda',
    color: 'var(--orange)',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'Bandung, Indonesia — Open to Remote',
    href: null,
    color: 'var(--text-dim)',
  },
]

function useScrollRef(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.transitionDelay = `${delay}s`
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    o.observe(el)
    return () => o.disconnect()
  }, [delay])
  return ref
}

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: '5rem 2rem 4rem',
        background: 'rgba(0,217,255,0.015)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div className="fade-up" ref={useScrollRef()}>
          <p className="section-label">// Get In Touch</p>
          <div className="line-accent" />
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Let's <span>Build</span> Together
          </h2>
          <p
            style={{
              color: 'var(--text-dim)',
              maxWidth: '520px',
              lineHeight: 1.8,
              marginBottom: '3rem',
              fontSize: '0.95rem',
            }}
          >
            I'm actively exploring opportunities in Web3 marketing, growth, and community roles. 
            If you're building something exciting on-chain — let's talk.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Links */}
          <div className="fade-up" ref={useScrollRef(0.1)}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {links.map((link, i) => (
                <div
                  key={i}
                  className="card"
                  style={{
                    padding: '1rem 1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <span
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '2px',
                      border: `1px solid ${link.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      flexShrink: 0,
                    }}
                  >
                    {link.icon}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-head)',
                        fontSize: '0.6rem',
                        letterSpacing: '0.15em',
                        color: 'var(--text-dim)',
                        textTransform: 'uppercase',
                        marginBottom: '2px',
                      }}
                    >
                      {link.label}
                    </div>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        style={{
                          color: link.color,
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          fontWeight: 500,
                          transition: 'opacity 0.2s',
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={(e) => (e.target.style.opacity = '0.7')}
                        onMouseLeave={(e) => (e.target.style.opacity = '1')}
                      >
                        {link.value}
                      </a>
                    ) : (
                      <span
                        style={{
                          color: link.color,
                          fontSize: '0.85rem',
                        }}
                      >
                        {link.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: CTA card */}
          <div className="fade-up" ref={useScrollRef(0.2)}>
            <div
              className="card"
              style={{
                padding: '2rem',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                borderColor: 'rgba(0,217,255,0.25)',
              }}
            >
              <div className="bracket bracket-tl" />
              <div className="bracket bracket-tr" />
              <div className="bracket bracket-bl" />
              <div className="bracket bracket-br" />

              {/* Glow bg */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at center, rgba(0,217,255,0.04), transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '2.5rem',
                  marginBottom: '1rem',
                }}
              >
                ⬡
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'white',
                  marginBottom: '0.75rem',
                }}
              >
                Ready to Scale Your Web3 Growth?
              </h3>
              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-dim)',
                  lineHeight: 1.8,
                  marginBottom: '1.5rem',
                }}
              >
                From campaign strategy to community ops — I bring creative thinking and analytical execution to every project.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href="mailto:trully.ananda@gmail.com" className="btn-primary" style={{ textAlign: 'center' }}>
                  Send Message
                </a>
                <a
                  href="https://linkedin.com/in/trullyananda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ textAlign: 'center' }}
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: '4rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.75rem',
              color: 'var(--text-dim)',
              letterSpacing: '0.05em',
            }}
          >
            © 2026 <span style={{ color: 'var(--cyan)' }}>Trully Ananda</span> — All rights reserved.
          </span>
          <span
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.65rem',
              color: 'var(--text-dim)',
              letterSpacing: '0.1em',
            }}
          >
            BUILT FOR WEB3 ⬡ OPEN TO REMOTE
          </span>
        </div>
      </div>
    </section>
  )
}
