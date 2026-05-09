import { useEffect, useRef } from 'react'

const awards = [
  {
    title: 'Assistant Designer — Jakarta Fashion Week 2026',
    issuer: 'Selaraserupa',
    year: '2026',
    icon: '🏆',
    highlight: true,
  },
  {
    title: 'Assistant Designer — Indonesia Young Fashion Designer 2026',
    issuer: 'Selaraserupa',
    year: '2026',
    icon: '⭐',
    highlight: true,
  },
  {
    title: 'Indonesia Fashion and Craft Awardee',
    issuer: 'Indonesian Fashion Chamber',
    year: '2023',
    icon: '🎖️',
  },
  {
    title: 'Chevron International REACH Scholarship',
    issuer: 'Institute of International Education (IIE)',
    year: '2017',
    icon: '🎓',
    highlight: true,
  },
]

const certs = [
  { name: 'TOEFL EPT Certificate', org: 'Lembaga Bahasa Widyatama', year: '2025' },
  { name: 'Digital Marketing Mini Course', org: 'RevoU', year: '2025' },
  { name: 'Data Science Bootcamp', org: 'Rakamin Academy', year: '2022' },
  { name: 'IT Support Professional Certificate', org: 'Google / Coursera', year: '2022' },
]

const education = [
  {
    degree: 'Master of Management',
    school: 'Universitas Widyatama',
    period: 'Jan 2023 — Oct 2025',
    gpa: '3.70 / 4.00',
    notes: [
      'Research: Social Media Marketing → Purchase Intentions via Brand Trust & Brand Image',
      'Active member, Corporate Branding Division — ULIN Organization',
    ],
  },
  {
    degree: 'Bachelor of Information Systems',
    school: 'Politeknik Caltex Riau',
    period: 'Aug 2017 — Sep 2021',
    gpa: '3.52 / 4.00',
    notes: [
      'Final Project: Business Intelligence Dashboard for Patient Satisfaction Analytics',
      'Chevron International REACH Scholarship Awardee',
      'Special Assistance Scholarship — Chevron (Jun 2018 – Sep 2021)',
    ],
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

export default function Achievements() {
  return (
    <section
      id="achievements"
      style={{ padding: '5rem 2rem', maxWidth: '1100px', margin: '0 auto' }}
    >
      {/* Header */}
      <div className="fade-up" ref={useScrollRef()}>
        <p className="section-label">// Recognition</p>
        <div className="line-accent" />
        <h2 className="section-title" style={{ marginBottom: '3.5rem' }}>
          Awards <span>&</span> Education
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
        }}
      >
        {/* Left: Awards + Certs */}
        <div>
          {/* Awards */}
          <div className="fade-up" ref={useScrollRef(0.1)} style={{ marginBottom: '2.5rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-head)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--cyan)',
                textTransform: 'uppercase',
                marginBottom: '1.2rem',
              }}
            >
              Awards & Recognition
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {awards.map((a, i) => (
                <div
                  key={i}
                  className="card"
                  style={{
                    padding: '1rem 1.2rem',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                    borderLeft: a.highlight ? '2px solid var(--cyan)' : '2px solid var(--border)',
                  }}
                >
                  <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{a.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'white',
                        lineHeight: 1.4,
                        marginBottom: '3px',
                      }}
                    >
                      {a.title}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                        {a.issuer}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-head)',
                          fontSize: '0.65rem',
                          color: a.highlight ? 'var(--cyan)' : 'var(--text-dim)',
                        }}
                      >
                        {a.year}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="fade-up" ref={useScrollRef(0.2)}>
            <p
              style={{
                fontFamily: 'var(--font-head)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--orange)',
                textTransform: 'uppercase',
                marginBottom: '1.2rem',
              }}
            >
              Certifications
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {certs.map((c, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px solid var(--border)',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text)', fontWeight: 500 }}>
                      {c.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{c.org}</div>
                  </div>
                  <span
                    className="hex-badge"
                    style={{ flexShrink: 0, fontSize: '0.65rem' }}
                  >
                    {c.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Education */}
        <div className="fade-up" ref={useScrollRef(0.15)}>
          <p
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: 'var(--cyan)',
              textTransform: 'uppercase',
              marginBottom: '1.2rem',
            }}
          >
            Education
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {education.map((e, i) => (
              <div
                key={i}
                className="card"
                style={{
                  padding: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div className="bracket bracket-tl" />
                <div className="bracket bracket-br" />

                {/* GPA badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    fontFamily: 'var(--font-head)',
                    fontSize: '0.7rem',
                    color: 'var(--cyan)',
                    background: 'var(--cyan-dim)',
                    border: '1px solid rgba(0,217,255,0.3)',
                    padding: '3px 8px',
                    borderRadius: '2px',
                  }}
                >
                  GPA {e.gpa}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-head)',
                    fontSize: '0.65rem',
                    color: 'var(--text-dim)',
                    letterSpacing: '0.1em',
                    marginBottom: '6px',
                  }}
                >
                  {e.period}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-head)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'white',
                    marginBottom: '4px',
                  }}
                >
                  {e.degree}
                </h3>
                <p
                  style={{
                    color: 'var(--cyan)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginBottom: '1rem',
                  }}
                >
                  {e.school}
                </p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {e.notes.map((n, ni) => (
                    <li
                      key={ni}
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text)',
                        lineHeight: 1.7,
                        display: 'flex',
                        gap: '8px',
                        marginBottom: '4px',
                      }}
                    >
                      <span style={{ color: 'var(--orange)', fontSize: '0.6rem', marginTop: '4px', flexShrink: 0 }}>◆</span>
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
