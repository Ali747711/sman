import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { IMG_NIGHT_FINISH, IMG_FRONT_SHIRT, IMG_BACK_SHIRT } from '../constants/images'

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!gridRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(gridRef.current?.children ?? []),
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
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
      id="gallery"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        {/* Header */}
        <span
          className="eyebrow"
          style={{ display: 'block', textAlign: 'center', marginBottom: 16 }}
        >
          RACE GALLERY
        </span>
        <h2
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(56px, 9vw, 100px)',
            textTransform: 'uppercase',
            color: 'var(--white)',
            textAlign: 'center',
            marginBottom: 64,
            lineHeight: 0.95,
            letterSpacing: '-0.01em',
          }}
        >
          MOMENTS
        </h2>

        {/* Asymmetric grid */}
        <div
          ref={gridRef}
          className="gallery-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: 8,
          }}
        >
          {/* Item 1 — tall left, spans 2 rows */}
          <div
            className="tall-item gallery-item"
            style={{
              gridRow: '1 / 3',
              overflow: 'hidden',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <img
              src={IMG_NIGHT_FINISH}
              alt="Night finish line crossing at Victoria 162 ultramarathon"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              className="gallery-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.6)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: 24,
              }}
            >
              <p
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: 20,
                  color: 'var(--white)',
                  letterSpacing: '0.08em',
                  margin: 0,
                }}
              >
                VICTORIA 162 — FINISH LINE
              </p>
            </div>
          </div>

          {/* Item 2 — top right */}
          <div
            className="gallery-item"
            style={{
              overflow: 'hidden',
              position: 'relative',
              cursor: 'pointer',
              aspectRatio: '1 / 1',
            }}
          >
            <img
              src={IMG_FRONT_SHIRT}
              alt="Front race shirt — Victoria 162 start line"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              className="gallery-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.6)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: 24,
              }}
            >
              <p
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: 20,
                  color: 'var(--white)',
                  letterSpacing: '0.08em',
                  margin: 0,
                }}
              >
                VICTORIA 162 — START
              </p>
            </div>
          </div>

          {/* Item 3 — bottom right */}
          <div
            className="gallery-item"
            style={{
              overflow: 'hidden',
              position: 'relative',
              cursor: 'pointer',
              aspectRatio: '1 / 1',
            }}
          >
            <img
              src={IMG_BACK_SHIRT}
              alt="Back of race shirt — 'For My Brother' dedication"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              className="gallery-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.6)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: 24,
              }}
            >
              <p
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: 20,
                  color: 'var(--white)',
                  letterSpacing: '0.08em',
                  margin: 0,
                }}
              >
                FOR MY BROTHER
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
          }
          .gallery-grid .tall-item {
            grid-row: auto !important;
          }
        }
      `}</style>
    </section>
  )
}
