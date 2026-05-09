import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Creative & Business Development Assistant',
    company: 'Selaraserupa',
    location: 'Bandung, Indonesia',
    period: 'Jun 2025 — Present',
    type: 'Full-time',
    highlights: [
      'Drove client outreach and partnership acquisition for collaborative fashion projects',
      'Led creative direction: campaign concepts, lookbook ideation, and seasonal storytelling',
      'Executed runway productions — styling, backstage coordination, and showday management',
      'Managed invoicing, admin workflows, and design development from moodboard to production',
      'Represented brand at Jakarta Fashion Week 2026 & Indonesia Young Fashion Designer 2026',
    ],
    tags: ['Brand Strategy', 'Creative Direction', 'Campaign Management'],
  },
  {
    title: 'Co-Founder & Head of Marketing',
    company: 'Take A Chill Pill',
    location: 'Bandung, Indonesia',
    period: 'Nov 2024 — Present',
    type: 'Founder',
    highlights: [
      'Co-built brand identity, product design, and business strategy for a local streetwear label',
      'Managed end-to-end digital marketing: social media content, Meta Ads (IG & FB), e-commerce ops',
      'Oversaw production coordination, inventory management, and customer service workflows',
    ],
    tags: ['Meta Ads', 'E-commerce', 'Brand Identity', 'Founder'],
  },
  {
    title: 'E-commerce Specialist',
    company: 'PT Kaya Mulia Anugrah (Gonegani)',
    location: 'Bandung, Indonesia',
    period: 'Oct 2022 — Oct 2023',
    type: 'Contract',
    highlights: [
      'Managed official Gonegani website: stock updates, product listings, and platform performance',
      'Monitored and processed online sales orders with accurate sales and admin record-keeping',
      'Designed website layout and performed product photo retouching for brand consistency',
    ],
    tags: ['E-commerce Ops', 'Web Management', 'Sales Analytics'],
  },
  {
    title: 'IT Support Intern',
    company: 'PT Telkom Indonesia',
    location: 'Pekanbaru, Indonesia',
    period: 'Mar 2021 — Jul 2021',
    type: 'Internship',
    highlights: [
      'Processed customer orders via StarClick; handled billing verification through Instagjastel',
      'Designed and developed a UI prototype for the IndiHome information system',
      'Internship Project: Sistem Informasi Telkom IndiHome Pekanbaru (2021)',
    ],
    tags: ['UI/UX Prototyping', 'IT Systems', 'Data Entry'],
  },
]

function ExperienceCard({ exp, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const typeColor =
    exp.type === 'Founder'
      ? 'var(--orange)'
      : exp.type === 'Internship'
      ? 'var(--text-dim)'
      : 'var(--cyan)'

  return (
    <div
      ref={ref}
      className="fade-up"
      style={{
        transitionDelay: `${index * 0.1}s`,
        display: 'grid',
        gridTemplateColumns: '100px 24px 1fr',
        gap: '0 1.5rem',
        alignItems: 'start',
      }}
    >
      {/* Date */}
      <div
        style={{
          textAlign: 'right',
          paddingTop: '4px',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-head)',
            fontSize: '0.65rem',
            color: 'var(--cyan)',
            letterSpacing: '0.05em',
            lineHeight: 1.4,
          }}
        >
          {exp.period.split('—').map((p, i) => (
            <span key={i} style={{ display: 'block' }}>
              {p.trim()}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline dot + line */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '6px',
        }}
      >
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: typeColor,
            boxShadow: `0 0 10px ${typeColor}`,
            flexShrink: 0,
            zIndex: 1,
          }}
        />
        {index < experiences.length - 1 && (
          <div
            style={{
              width: '1px',
              height: '100%',
              minHeight: '80px',
              background: 'linear-gradient(to bottom, var(--border-hover), var(--border))',
              marginTop: '6px',
            }}
          />
        )}
      </div>

      {/* Content card */}
      <div
        className="card"
        style={{
          padding: '1.5rem',
          marginBottom: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Corner bracket */}
        <div className="bracket bracket-tl" />
        <div className="bracket bracket-br" />

        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.5rem',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'white',
            }}
          >
            {exp.title}
          </h3>
          <span
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.6rem',
              letterSpacing: '0.15em',
              color: typeColor,
              border: `1px solid ${typeColor}`,
              padding: '2px 8px',
              borderRadius: '2px',
              textTransform: 'uppercase',
            }}
          >
            {exp.type}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            marginBottom: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '0.8rem',
              color: 'var(--cyan)',
              fontWeight: 600,
            }}
          >
            {exp.company}
          </span>
          <span style={{ color: 'var(--border-hover)' }}>•</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            {exp.location}
          </span>
        </div>

        {/* Highlights */}
        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1rem' }}>
          {exp.highlights.map((h, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                gap: '8px',
                fontSize: '0.85rem',
                color: 'var(--text)',
                lineHeight: 1.7,
                marginBottom: '4px',
              }}
            >
              <span
                style={{
                  color: 'var(--cyan)',
                  flexShrink: 0,
                  marginTop: '2px',
                  fontSize: '0.6rem',
                }}
              >
                ◆
              </span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {exp.tags.map((t, i) => (
            <span key={i} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      style={{ padding: '5rem 2rem', maxWidth: '1000px', margin: '0 auto' }}
    >
      <div className="fade-up" ref={useScrollRef()}>
        <p className="section-label">// Work History</p>
        <div className="line-accent" />
        <h2 className="section-title" style={{ marginBottom: '3.5rem' }}>
          Experience <span>&</span> Track Record
        </h2>
      </div>

      <div>
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} exp={exp} index={i} />
        ))}
      </div>
    </section>
  )
}

function useScrollRef() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}
