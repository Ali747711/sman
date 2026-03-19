import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { IMG_BACK_SHIRT } from '../constants/images'

export default function About() {
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        x: -60,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: textRef.current, start: 'top 80%', once: true },
      })
      gsap.from(imageRef.current, {
        x: 60,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: imageRef.current, start: 'top 80%', once: true },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      className="section-pad"
      style={{ backgroundColor: 'var(--bg-section)' }}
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 'clamp(48px, 6vw, 80px)',
            alignItems: 'center',
          }}
        >
          {/* LEFT — Text column */}
          <div ref={textRef}>
            <span className="eyebrow">MY STORY</span>
            <div className="accent-line" style={{ marginTop: 16, marginBottom: 32 }} />

            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: 'clamp(48px, 7vw, 88px)',
                textTransform: 'uppercase',
                color: 'var(--white)',
                lineHeight: 0.92,
                marginBottom: 32,
                whiteSpace: 'pre-line',
              }}
            >
              {'Built From\nNothing.'}
            </h2>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: 'var(--text-muted)',
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              My name is Sman. I am not just an athlete — I am a product of pain, discipline, and an unbreakable mindset.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: 'var(--text-muted)',
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              Just two years ago, I couldn't even run 500 meters. Today, I run ultramarathons that most people wouldn't even dare to attempt.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: 'var(--text-muted)',
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              I didn't grow up as a professional athlete. I built myself from nothing — step by step, run by run, through struggle, injuries, and mental battles.
            </p>

            {/* Brother tribute */}
            <div
              style={{
                borderLeft: '3px solid var(--accent)',
                paddingLeft: 20,
                marginTop: 32,
              }}
            >
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontStyle: 'italic',
                  fontSize: 15,
                  color: '#888888',
                  lineHeight: 1.75,
                  marginBottom: 16,
                }}
              >
                A few years ago, I lost my younger brother in a tragic accident. Since that day, my life changed completely.
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontStyle: 'italic',
                  fontSize: 15,
                  color: '#888888',
                  lineHeight: 1.75,
                }}
              >
                Every run I do… I do it for him. Every kilometer carries his name.
              </p>
            </div>

            {/* Bottom accent line */}
            <div
              style={{
                width: '3.5rem',
                height: '2px',
                backgroundColor: 'var(--accent)',
                marginTop: '2rem',
              }}
            />
          </div>

          {/* RIGHT — Image column */}
          <div ref={imageRef} style={{ position: 'relative' }}>
            <img
              src={IMG_BACK_SHIRT}
              alt="Sman's shirt back bearing tribute to his brother — a symbol of every run dedicated to his memory"
              style={{
                width: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                aspectRatio: '3/4',
                display: 'block',
              }}
            />
            {/* Bottom fade overlay */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '40%',
                background:
                  'linear-gradient(to top, rgba(8,8,8,0.95) 0%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
