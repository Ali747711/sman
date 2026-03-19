import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

interface StatItem {
  value: number
  unit: string
  label: string
  suffix: string
}

const STATS: StatItem[] = [
  { value: 400,  unit: 'KM',   label: 'Single Run Distance',   suffix: '' },
  { value: 164,  unit: 'KM',   label: 'Victoria 162 Distance', suffix: '' },
  { value: 7744, unit: 'M',    label: 'Elevation Gained',       suffix: '' },
  { value: 40,   unit: 'HRS+', label: 'Victoria Finish Time',   suffix: '' },
  { value: 6,    unit: 'DAYS', label: '400km Completion',       suffix: '' },
  { value: 100,  unit: 'KM',   label: 'Ultramarathon Distance', suffix: '' },
]

export default function Stats() {
  const gridRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      STATS.forEach((stat, i) => {
        const el = counterRefs.current[i]
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stat.value,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString()
          },
        })
      })

      gsap.from(Array.from(gridRef.current?.children ?? []), {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="achievements"
      className="section-pad"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div
        style={{
          maxWidth: '80rem',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: 'clamp(24px, 4vw, 48px)',
          paddingRight: 'clamp(24px, 4vw, 48px)',
        }}
      >
        {/* Section heading */}
        <div style={{ marginBottom: '5rem', textAlign: 'center' }}>
          <span
            className="eyebrow"
            style={{ display: 'block', textAlign: 'center', marginBottom: 16 }}
          >
            Performance
          </span>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(48px, 8vw, 100px)',
              textTransform: 'uppercase',
              color: 'var(--white)',
              lineHeight: 0.92,
              margin: 0,
            }}
          >
            By the Numbers
          </h2>
        </div>

        {/* Stats grid */}
        <div
          ref={gridRef}
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2px',
            background: 'var(--border)',
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: '48px 32px',
                textAlign: 'center',
                backgroundColor: 'var(--bg)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <span
                  ref={(el) => {
                    counterRefs.current[i] = el
                  }}
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 900,
                    fontSize: 'clamp(64px, 10vw, 100px)',
                    color: 'var(--white)',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  0
                </span>
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(20px, 3vw, 28px)',
                    color: 'var(--accent)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {stat.unit}
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginTop: 12,
                  marginBottom: 0,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive breakpoint override */}
      <style>{`
        @media (min-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}
