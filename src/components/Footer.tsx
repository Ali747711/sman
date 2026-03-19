export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        padding: '32px 0',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 22,
            color: 'var(--accent)',
            letterSpacing: '0.15em',
          }}
        >
          SMAN
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 13,
            color: 'var(--text-muted)',
          }}
        >
          © 2026 Aliev Sokhib. All rights reserved.
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 12,
            color: '#444',
            fontStyle: 'italic',
          }}
        >
          "I'm just a player in the game of limits."
        </span>
      </div>
    </footer>
  )
}
