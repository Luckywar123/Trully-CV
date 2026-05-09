import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    category: 'Digital Marketing',
    icon: '📡',
    skills: [
      { name: 'Meta Ads Manager', level: 90 },
      { name: 'Social Media Strategy', level: 92 },
      { name: 'Campaign Management', level: 88 },
      { name: 'Content Creation', level: 85 },
    ],
  },
  {
    category: 'E-commerce & Growth',
    icon: '📈',
    skills: [
      { name: 'E-commerce Operations', level: 87 },
      { name: 'Conversion Optimization', level: 80 },
      { name: 'Sales Analytics', level: 82 },
      { name: 'Customer Acquisition', level: 85 },
    ],
  },
  {
    category: 'Brand & Creative',
    icon: '✦',
    skills: [
      { name: 'Brand Development', level: 90 },
      { name: 'Creative Direction', level: 88 },
      { name: 'Visual Storytelling', level: 85 },
      { name: 'UI/UX Design (Basic)', level: 72 },
    ],
  },
  {
    category: 'Technical',
    icon: '⬡',
    skills: [
      { name: 'CMS Platforms', level: 80 },
      { name: 'CRM & Project Tools', level: 78 },
      { name: 'Data Analysis', level: 75 },
      { name: 'Microsoft Office / Canva', level: 88 },
    ],
  },
]

const tools = [
  'Meta Ads Manager', 'Canva', 'Shopee', 'Tokopedia',
  'Google Analytics', 'CRM Tools', 'Figma (Basic)', 'Excel',
  'Instagram', 'Facebook', 'Notion', 'Trello',
]

const web3Interest = [
  'Community Growth', 'Token Marketing', 'Discord Strategy',
  'NFT Campaigns', 'DeFi UX Research', 'On-chain Analytics',
]

function SkillBar({ name, level, delay }) {
  const barRef = useRef(null)

  useEffect(() => {
    const el = barRef.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.width = `${level}%`
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [level])

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '6px',
        }}
      >
        <span style={{ fontSize: '0.8rem', color: 'var(--text)' }}>{name}</span>
        <span
          style={{
            fontFamily: 'var(--font-head)',
            fontSize: '0.65rem',
            color: 'var(--cyan)',
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: '3px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '0',
          overflow: 'visible',
          position: 'relative',
        }}
      >
        <div
          ref={barRef}
          className="skill-bar-fill"
          style={{
            width: '0%',
            transition: `width 1.2s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`,
          }}
        />
      </div>
    </div>
  )
}

function useScrollRef() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return ref
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: '5rem 2rem',
        background: 'rgba(0,217,255,0.02)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="fade-up" ref={useScrollRef()}>
          <p className="section-label">// Capabilities</p>
          <div className="line-accent" />
          <h2 className="section-title" style={{ marginBottom: '3.5rem' }}>
            Skills <span>&</span> Expertise
          </h2>
        </div>

        {/* Skill bars grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem',
          }}
        >
          {skillGroups.map((group, gi) => {
            const ref = useRef(null)
            useEffect(() => {
              const el = ref.current
              if (!el) return
              const o = new IntersectionObserver(
                ([e]) => { if (e.isIntersecting) el.classList.add('visible') },
                { threshold: 0.15 }
              )
              o.observe(el)
              return () => o.disconnect()
            }, [])

            return (
              <div
                key={gi}
                ref={ref}
                className="card fade-up"
                style={{
                  padding: '1.5rem',
                  transitionDelay: `${gi * 0.1}s`,
                  position: 'relative',
                }}
              >
                <div className="bracket bracket-tl" />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '1.2rem',
                  }}
                >
                  <span style={{ fontSize: '1.1rem' }}>{group.icon}</span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-head)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'white',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {group.category}
                  </h3>
                </div>
                {group.skills.map((s, si) => (
                  <SkillBar key={si} name={s.name} level={s.level} delay={si * 0.1} />
                ))}
              </div>
            )
          })}
        </div>

        {/* Tools row */}
        <div className="fade-up" ref={useScrollRef()} style={{ marginBottom: '2rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: 'var(--text-dim)',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            Tools & Platforms
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {tools.map((t, i) => (
              <span
                key={i}
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.05em',
                  color: 'var(--text)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  padding: '6px 14px',
                  borderRadius: '2px',
                  transition: 'all 0.3s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = 'var(--cyan)'
                  e.target.style.color = 'var(--cyan)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'var(--border)'
                  e.target.style.color = 'var(--text)'
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Web3 Interest */}
        <div className="fade-up" ref={useScrollRef()}>
          <p
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: 'var(--orange)',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            Web3 Interest Areas
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {web3Interest.map((t, i) => (
              <span
                key={i}
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.05em',
                  color: 'var(--orange)',
                  background: 'var(--orange-dim)',
                  border: '1px solid rgba(255,107,53,0.3)',
                  padding: '6px 14px',
                  borderRadius: '2px',
                }}
              >
                ◆ {t}
              </span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div
          className="fade-up"
          ref={useScrollRef()}
          style={{
            marginTop: '2rem',
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            { lang: 'Bahasa Indonesia', level: 'Native', pct: 100 },
            { lang: 'English', level: 'Professional • TOEFL Certified', pct: 85 },
          ].map((l, i) => (
            <div
              key={i}
              className="card"
              style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flex: '1', minWidth: '220px' }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--cyan)',
                  minWidth: '48px',
                }}
              >
                {l.pct}%
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'white', fontSize: '0.9rem' }}>{l.lang}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{l.level}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
