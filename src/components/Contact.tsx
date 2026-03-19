import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const socialsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !detailsRef.current || !socialsRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [detailsRef.current, socialsRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            once: true,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const contactLinkStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    color: 'var(--text-muted)',
    textDecoration: 'none',
    fontFamily: 'Inter, sans-serif',
    fontSize: 15,
    transition: 'color 0.25s',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-pad"
      style={{ backgroundColor: 'var(--bg-section)' }}
    >
      <div
        style={{
          maxWidth: 672,
          margin: '0 auto',
          textAlign: 'center',
          padding: '0 24px',
        }}
      >
        {/* Header */}
        <span
          className="eyebrow"
          style={{ display: 'block', marginBottom: 16 }}
        >
          GET IN TOUCH
        </span>
        <h2
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(48px, 8vw, 96px)',
            textTransform: 'uppercase',
            color: 'var(--white)',
            lineHeight: 0.95,
            letterSpacing: '-0.01em',
            margin: 0,
          }}
        >
          LET'S CONNECT
        </h2>

        {/* Tagline */}
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontSize: 16,
            color: 'var(--text-muted)',
            lineHeight: 1.75,
            maxWidth: 560,
            margin: '16px auto 64px',
          }}
        >
          Open for brand collaborations, endurance gear partnerships, and
          motivational speaking opportunities.
        </p>

        {/* Contact details */}
        <div
          ref={detailsRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            marginBottom: 64,
          }}
        >
          {/* Email */}
          <a
            href="mailto:alievsohib0@gmail.com"
            style={contactLinkStyle}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            alievsohib0@gmail.com
          </a>

          {/* Location */}
          <a
            href="https://maps.google.com/?q=Busan,+South+Korea"
            target="_blank"
            rel="noopener noreferrer"
            style={contactLinkStyle}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Busan, South Korea
          </a>

          {/* Phone */}
          <a
            href="tel:01056647557"
            style={contactLinkStyle}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.14 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z" />
            </svg>
            010-5664-7557
          </a>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 56,
            height: 1,
            background: 'var(--border)',
            margin: '48px auto',
          }}
        />

        {/* Social links */}
        <div
          ref={socialsRef}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 40,
            flexWrap: 'wrap',
          }}
        >
          {/* Instagram */}
          <a
            href="https://instagram.com/41sman"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            style={{
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
              transition: 'color 0.25s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            aria-label="Instagram — @41sman"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            <span
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 8,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              INSTAGRAM
            </span>
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/@Sman41-97"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            style={{
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
              transition: 'color 0.25s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            aria-label="YouTube channel"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
              <polygon
                points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            <span
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 8,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              YOUTUBE
            </span>
          </a>

          {/* Strava */}
          <a
            href="https://strava.app.link/mrluxlpBB1b"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            style={{
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
              transition: 'color 0.25s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            aria-label="Strava profile"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M13 4a1 1 0 1 0 2 0 1 1 0 0 0-2 0" />
              <path d="m7 17 3-8 3 4 2-3 3 7" />
            </svg>
            <span
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 8,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              STRAVA
            </span>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/share/1Nc95Svteu/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            style={{
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
              transition: 'color 0.25s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            aria-label="Facebook profile"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            <span
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 8,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              FACEBOOK
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
