import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { IMG_BACK_SHIRT } from '../constants/images'

export default function BrotherSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !bgRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.6,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            once: true,
          },
        },
      )

      const bgImg = bgRef.current!.querySelector('img')
      if (bgImg) {
        gsap.fromTo(
          bgImg,
          { scale: 1.2 },
          {
            scale: 1,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              once: true,
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="section-pad"
      style={{
        backgroundColor: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background image — 90% dark overlay */}
      <div
        ref={bgRef}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      >
        <img
          src={IMG_BACK_SHIRT}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: 'scale(1.08)',
            opacity: 0.28,
          }}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, var(--bg) 0%, rgba(8,8,8,0.45) 50%, var(--bg) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 720,
          margin: '0 auto',
          padding: '0 32px',
          textAlign: 'center',
        }}
      >
        {/* Top accent line */}
        <span
          className="accent-line"
          style={{ margin: '0 auto 40px' }}
        />

        {/* Opening eyebrow */}
        <p
          className="eyebrow"
          style={{ marginBottom: '2.5rem', textAlign: 'center' }}
        >
          FOR MY BROTHER
        </p>

        {/* Main quote */}
        <blockquote
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(32px, 6vw, 64px)',
            color: 'var(--white)',
            lineHeight: 1.1,
            marginBottom: 32,
            marginLeft: 0,
            marginRight: 0,
            marginTop: 0,
            fontStyle: 'italic',
          }}
        >
          "He died. But his dreams live in my heart.
          <br />I run with my Brother…"
        </blockquote>

        {/* Paragraph 1 */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 17,
            lineHeight: 1.85,
            color: 'var(--text-muted)',
            marginBottom: '1.5rem',
            marginTop: 0,
          }}
        >
          A few years ago, I lost my younger brother in a tragic accident. Since that day,
          my life changed completely.
        </p>

        {/* Paragraph 2 */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 17,
            lineHeight: 1.85,
            color: 'var(--text-muted)',
            marginBottom: 0,
            marginTop: 0,
          }}
        >
          When I push through exhaustion… when my body wants to quit — I remember him.
          And I keep going.
        </p>

        {/* Vertical separator */}
        <div
          style={{
            width: 1,
            height: 40,
            background: 'var(--accent)',
            margin: '32px auto',
          }}
        />

        {/* Final statement */}
        <p
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(18px, 3vw, 28px)',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--accent)',
            marginTop: '1rem',
            marginBottom: 0,
          }}
        >
          EVERY KILOMETER CARRIES HIS NAME
        </p>

        {/* Bottom accent line */}
        <span
          className="accent-line"
          style={{ margin: '32px auto 0' }}
        />
      </div>
    </section>
  )
}
