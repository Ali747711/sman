import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { IMG_FRONT_SHIRT } from '../constants/images'

const specs = [
  { number: '164', unit: 'KM', label: 'Distance' },
  { number: '7744', unit: 'M', label: 'Elevation' },
  { number: '40h 34m', unit: '', label: 'Finish Time' },
  { number: '2026', unit: '', label: 'Year' },
]

const achievements = [
  '164km, 7744m elevation — Hong Kong',
  'Completed without watch or specialized gear',
  'Race time: 40 hours 34 minutes',
]

export default function VictoriaRace() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!imageRef.current || !detailsRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            once: true,
          },
        },
      )

      gsap.fromTo(
        Array.from(detailsRef.current?.children ?? []),
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: detailsRef.current,
            start: 'top bottom',
            once: true,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="victoria"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--bg-section)' }}
    >
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Header */}
        <div style={{ width: '100%', marginBottom: '4rem', position: 'relative' }}>
          <span className="eyebrow">SIGNATURE RACE</span>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(72px, 12vw, 160px)',
              textTransform: 'uppercase',
              color: 'var(--white)',
              lineHeight: 0.88,
              marginTop: '1rem',
              marginBottom: 0,
            }}
          >
            VICTORIA 162
          </h2>
          <div
            style={{
              width: '6rem',
              height: '1px',
              backgroundColor: 'var(--accent)',
              marginTop: '2rem',
            }}
          />
        </div>

        {/* Two-column grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '80px',
            alignItems: 'start',
          }}
        >
          {/* LEFT — Image column */}
          <div ref={imageRef} style={{ position: 'relative', overflow: 'hidden' }}>
            <img
              src={IMG_FRONT_SHIRT}
              style={{
                width: '100%',
                aspectRatio: '2/3',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
              }}
              alt="Aliev Sokhib at Victoria 162 start line in lime green LIMITS GAME shirt"
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                backgroundColor: 'var(--accent)',
                color: '#000',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: 12,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '10px 20px',
              }}
            >
              FIRST FROM CENTRAL ASIA
            </div>
          </div>

          {/* RIGHT — Details column */}
          <div ref={detailsRef}>

            {/* Race specs grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '32px',
                marginBottom: '40px',
              }}
            >
              {specs.map((spec) => (
                <div key={spec.label}>
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 900,
                      fontSize: 'clamp(36px, 5vw, 56px)',
                      color: 'var(--accent)',
                      lineHeight: 1,
                    }}
                  >
                    {spec.number}
                    {spec.unit && (
                      <span
                        style={{
                          fontSize: '60%',
                          color: 'var(--text-muted)',
                          marginLeft: 4,
                        }}
                      >
                        {spec.unit}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      marginTop: 6,
                    }}
                  >
                    {spec.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Blockquote */}
            <blockquote
              style={{
                borderLeft: '3px solid var(--accent)',
                paddingLeft: 24,
                marginBottom: 24,
                marginLeft: 0,
                marginRight: 0,
                marginTop: 0,
              }}
            >
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontStyle: 'italic',
                  fontSize: 18,
                  color: 'var(--text-muted)',
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                "No watch. No luxury gear. Just mindset."
              </p>
            </blockquote>

            {/* Paragraph */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 15,
                color: 'var(--text-muted)',
                lineHeight: 1.75,
                marginBottom: 24,
                marginTop: 0,
              }}
            >
              I ran it in simple shoes, without luxury gear — proving that mindset is stronger
              than comfort. No one from Central Asia had finished it before me.
            </p>

            {/* Badge */}
            <div
              style={{
                display: 'inline-block',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '12px 20px',
                marginTop: 8,
              }}
            >
              FIRST FINISHER FROM CENTRAL ASIA
            </div>

            {/* Achievements list */}
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '1.5rem 0 0',
              }}
            >
              {achievements.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: 14,
                    color: 'var(--text-muted)',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: '0.375rem',
                      height: '0.375rem',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent)',
                      marginRight: '0.75rem',
                      flexShrink: 0,
                    }}
                  />
                  {item}
                </li>
              ))}
            </ul>

          </div>
        </div>
      </div>
    </section>
  )
}
