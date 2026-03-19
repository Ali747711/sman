import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'

export default function Goals() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardsRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(cardsRef.current?.children ?? []),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top bottom',
            once: true,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const bulletStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
    fontSize: 13,
    color: 'var(--text-muted)',
    fontFamily: 'Inter, sans-serif',
  }

  const dotStyle: React.CSSProperties = {
    width: 4,
    height: 4,
    borderRadius: '50%',
    backgroundColor: 'var(--accent)',
    flexShrink: 0,
  }

  return (
    <section
      id="goals"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--bg-section)' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        {/* Header */}
        <span
          className="eyebrow"
          style={{ display: 'block', textAlign: 'center', marginBottom: 16 }}
        >
          NEXT CHAPTERS
        </span>
        <h2
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(56px, 9vw, 110px)',
            textTransform: 'uppercase',
            color: 'var(--white)',
            textAlign: 'center',
            marginBottom: 64,
            lineHeight: 0.95,
            letterSpacing: '-0.01em',
          }}
        >
          WHAT'S NEXT
        </h2>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 32,
          }}
          className="goals-grid"
        >
          {/* Card 1 — Badwater 135 */}
          <div
            className="goal-card"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              padding: '48px 40px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(80px, 12vw, 120px)',
                color: 'var(--accent)',
                lineHeight: 0.9,
                marginBottom: 8,
              }}
            >
              2027
            </div>
            <div
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 44px)',
                textTransform: 'uppercase',
                color: 'var(--white)',
                lineHeight: 1,
              }}
            >
              BADWATER 135
            </div>
            <div
              className="eyebrow"
              style={{ marginTop: 8, marginBottom: 16, display: 'block' }}
            >
              Death Valley, California
            </div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: 15,
                color: 'var(--text-muted)',
                lineHeight: 1.75,
              }}
            >
              135 miles through one of the world's most brutal courses. Death
              Valley heat. 130°F temperatures. The ultimate test of human
              endurance.
            </p>

            {/* Divider */}
            <div
              className="accent-line"
              style={{
                width: 48,
                height: 1,
                backgroundColor: 'var(--accent)',
                marginTop: 24,
                marginBottom: 24,
              }}
            />

            {/* Bullets */}
            <div>
              <div style={bulletStyle}>
                <span style={dotStyle} />
                135 miles / 217 km through Death Valley
              </div>
              <div style={bulletStyle}>
                <span style={dotStyle} />
                Temperatures reaching 130°F / 54°C
              </div>
              <div style={bulletStyle}>
                <span style={dotStyle} />
                Target year: 2027
              </div>
            </div>

            {/* Status badge */}
            <div
              style={{
                display: 'inline-block',
                marginTop: 16,
                backgroundColor: 'rgba(163,230,53,0.1)',
                border: '1px solid rgba(163,230,53,0.3)',
                color: 'var(--accent)',
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '8px 16px',
              }}
            >
              IN TRAINING
            </div>
          </div>

          {/* Card 2 — Barkley Marathons */}
          <div
            className="goal-card"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              padding: '48px 40px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(80px, 12vw, 120px)',
                color: 'var(--accent)',
                lineHeight: 0.9,
                marginBottom: 8,
              }}
            >
              2028
            </div>
            <div
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 44px)',
                textTransform: 'uppercase',
                color: 'var(--white)',
                lineHeight: 1,
              }}
            >
              BARKLEY MARATHONS
            </div>
            <div
              className="eyebrow"
              style={{ marginTop: 8, marginBottom: 16, display: 'block' }}
            >
              Frozen Head, Tennessee
            </div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: 15,
                color: 'var(--text-muted)',
                lineHeight: 1.75,
              }}
            >
              ~100 miles, ~60,000 feet elevation. The most secretive race on
              Earth. Only ~20 finishers in 40 years. The ultimate test of
              navigation and willpower.
            </p>

            {/* Divider */}
            <div
              className="accent-line"
              style={{
                width: 48,
                height: 1,
                backgroundColor: 'var(--accent)',
                marginTop: 24,
                marginBottom: 24,
              }}
            />

            {/* Bullets */}
            <div>
              <div style={bulletStyle}>
                <span style={dotStyle} />
                ~100 miles of unmarked trail
              </div>
              <div style={bulletStyle}>
                <span style={dotStyle} />
                ~60,000 feet cumulative elevation
              </div>
              <div style={bulletStyle}>
                <span style={dotStyle} />
                Target year: 2028
              </div>
            </div>

            {/* Status badge */}
            <div
              style={{
                display: 'inline-block',
                marginTop: 16,
                backgroundColor: 'rgba(163,230,53,0.1)',
                border: '1px solid rgba(163,230,53,0.3)',
                color: 'var(--accent)',
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '8px 16px',
              }}
            >
              THE FINAL GOAL
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <blockquote
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(22px, 4vw, 38px)',
            color: 'var(--white)',
            fontStyle: 'italic',
            textAlign: 'center',
            maxWidth: 600,
            margin: '64px auto 0',
          }}
        >
          <span style={{ color: 'var(--accent)', marginRight: 8 }}>"</span>
          I will not just participate. I will conquer.
          <span style={{ color: 'var(--accent)', marginLeft: 8 }}>"</span>
        </blockquote>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .goals-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
