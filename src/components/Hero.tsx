import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { IMG_NIGHT_FINISH } from '../constants/images'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLSpanElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const mottoRef = useRef<HTMLParagraphElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from(subtitleRef.current, { y: 30, opacity: 0, duration: 0.9, delay: 0.3 })
        .from(
          nameRef.current?.children ?? [],
          { y: 100, opacity: 0, skewX: -4, duration: 1.3, stagger: 0.15 },
          '-=0.5',
        )
        .from(mottoRef.current, { y: 30, opacity: 0, duration: 0.9 }, '-=0.6')
        .from(taglineRef.current, { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')

      // Parallax
      gsap.to(bgRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position: 'relative',
        height: '100svh',
        overflow: 'hidden',
      }}
    >
      {/* Background image — separate layer for parallax */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: 0,
          willChange: 'transform',
        }}
      >
        <img
          src={IMG_NIGHT_FINISH}
          alt="Sokhib Aliev crossing the finish line at night during an ultra-endurance race"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '120%',
            objectFit: 'cover',
            objectPosition: 'center',
            top: '-10%',
          }}
        />
      </div>

      {/* Dark gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          height: '100%',
          paddingTop: '72px',
          paddingBottom: '5rem',
          paddingLeft: 'clamp(2rem, 5vw, 5rem)',
          paddingRight: 'clamp(2rem, 5vw, 5rem)',
        }}
      >
        {/* Eyebrow */}
        <span
          ref={subtitleRef}
          style={{
            display: 'block',
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: '13px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#a3e635',
            marginBottom: '1.25rem',
          }}
        >
          Ultra Endurance Athlete
        </span>

        {/* Name */}
        <h1
          ref={nameRef}
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(80px, 13vw, 170px)',
            textTransform: 'uppercase',
            color: '#ffffff',
            lineHeight: 0.88,
            margin: 0,
            padding: 0,
          }}
        >
          <span style={{ display: 'block' }}>Aliev</span>
          <span style={{ display: 'block' }}>Sokhib</span>
        </h1>

        {/* Motto */}
        <p
          ref={mottoRef}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: '18px',
            color: '#888888',
            marginTop: '2rem',
            marginBottom: 0,
            maxWidth: '28rem',
          }}
        >
          &ldquo;I&apos;m just a player in the game of limits.&rdquo;
        </p>

        {/* Tagline */}
        <p
          ref={taglineRef}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '14px',
            color: '#555555',
            marginTop: '0.75rem',
            marginBottom: 0,
            maxWidth: '24rem',
          }}
        >
          From 500 meters to 400 km — built through pain, discipline, and purpose.
        </p>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="#about"
          className="btn-primary"
          style={{
            marginTop: '2.5rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          Explore My Journey
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#555555',
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <span>Scroll</span>
        <div
          style={{
            width: '1px',
            height: '3rem',
            background: 'linear-gradient(to bottom, transparent, #a3e635, transparent)',
          }}
        />
      </div>
    </section>
  )
}
