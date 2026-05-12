import { clientRows, CLIENT_BLUEPRINT_TITLE, CLIENT_BLUEPRINT_SUBTITLE } from './data'

// =============================================================================
// COLOR TOKENS — restrained accents on near-black surface
// =============================================================================
const accent: Record<string, string> = {
  blue:   '#60A5FA',
  green:  '#34D399',
  orange: '#FB923C',
  red:    '#F87171',
  violet: '#A78BFA',
  yellow: '#FBBF24',
  grey:   '#A3A3A3',
  white:  '#E5E5E5',
}

// =============================================================================
// PLACEHOLDER DETECTION
// Treat anything containing [ and ] as a "needs input" field
// =============================================================================
const isPlaceholder = (s: string) => /\[[^\]]+\]/.test(s)
const isBandLabel = (s: string) => s.startsWith('—') && s.endsWith('—')

export default function ClientTemplatePage() {
  return (
    <main style={{
      background: '#0A0A0A',
      minHeight: '100vh',
      color: '#EDEDED',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      letterSpacing: '-0.01em',
    }}>
      {/* Subtle radial gradient ambient light — top */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '1200px',
        height: '600px',
        background: 'radial-gradient(ellipse at center top, rgba(167,139,250,0.08), transparent 60%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* ===================================================================
          HERO
          =================================================================== */}
      <header style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: 1200,
        margin: '0 auto',
        padding: '140px 48px 100px',
        textAlign: 'center',
      }}>
        {/* Eyebrow badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 14px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 999,
          fontSize: 12,
          color: '#A3A3A3',
          marginBottom: 32,
          letterSpacing: '0.02em',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: '#34D399',
            boxShadow: '0 0 8px rgba(52,211,153,0.6)',
          }} />
          Client Blueprint Template · v1
        </div>

        {/* Display title */}
        <h1 style={{
          fontSize: 'clamp(44px, 6vw, 72px)',
          fontWeight: 600,
          lineHeight: 1.05,
          margin: 0,
          marginBottom: 24,
          letterSpacing: '-0.04em',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #B8B8B8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          {CLIENT_BLUEPRINT_TITLE}
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(16px, 1.5vw, 19px)',
          color: '#888888',
          maxWidth: 640,
          margin: '0 auto 48px',
          lineHeight: 1.5,
          fontWeight: 400,
        }}>
          {CLIENT_BLUEPRINT_SUBTITLE}
        </p>

        {/* Usage card — sits below hero, refined */}
        <div style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: '24px 28px',
          background: 'rgba(20,20,22,0.6)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 12,
          backdropFilter: 'blur(20px)',
          textAlign: 'left',
        }}>
          <div style={{
            fontSize: 11,
            letterSpacing: '0.15em',
            color: '#FBBF24',
            fontWeight: 600,
            marginBottom: 12,
            textTransform: 'uppercase',
          }}>
            How to use this template
          </div>
          <ol style={{
            margin: 0,
            paddingLeft: 20,
            fontSize: 14,
            lineHeight: 1.7,
            color: '#B8B8B8',
          }}>
            <li>Duplicate <code style={codeStyle}>app/client-template/data.ts</code> as <code style={codeStyle}>app/clients/[name]/data.ts</code></li>
            <li>Conduct the 5-section Blueprint Session founder interview</li>
            <li>Replace every placeholder with the client's real answers</li>
            <li>Deploy to <code style={codeStyle}>[client].com/blueprint</code> or a subdomain</li>
          </ol>
        </div>
      </header>

      {/* ===================================================================
          BANDS
          =================================================================== */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {clientRows.map((row, rowIndex) => (
          <section key={rowIndex} style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '60px 48px',
          }}>
            {/* Band header */}
            {row.bandTitle && (
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 24,
                marginBottom: 40,
              }}>
                <div>
                  <div style={{
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    color: '#666666',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    marginBottom: 6,
                  }}>
                    Band {String(rowIndex + 1).padStart(2, '0')}
                  </div>
                  <h2 style={{
                    fontSize: 28,
                    fontWeight: 600,
                    color: '#F5F5F5',
                    margin: 0,
                    letterSpacing: '-0.03em',
                  }}>
                    {row.bandTitle.replace(/^\S+\s+/, '')}
                  </h2>
                </div>
                <span style={{
                  flex: 1,
                  height: 1,
                  background: 'linear-gradient(90deg, rgba(255,255,255,0.12), rgba(255,255,255,0))',
                  alignSelf: 'center',
                  marginTop: 8,
                }} />
              </div>
            )}

            {/* Sections grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 16,
            }}>
              {row.sections.map((section) => {
                const a = accent[section.color] || accent.grey
                const span = section.span || 1
                return (
                  <article
                    key={section.id}
                    style={{
                      gridColumn: `span ${span}`,
                      background: 'linear-gradient(180deg, rgba(20,20,22,0.8), rgba(14,14,16,0.8))',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: 14,
                      padding: '28px 28px 32px',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'border-color 0.2s ease, transform 0.2s ease',
                    }}
                  >
                    {/* Accent strip */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, ${a}, transparent 70%)`,
                      opacity: 0.6,
                    }} />

                    {/* Section header */}
                    <header style={{ marginBottom: 24 }}>
                      <div style={{
                        fontSize: 10,
                        letterSpacing: '0.16em',
                        fontWeight: 600,
                        color: a,
                        marginBottom: 8,
                        textTransform: 'uppercase',
                        opacity: 0.85,
                      }}>
                        {section.id.replace(/-/g, ' · ')}
                      </div>
                      <h3 style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: '#FAFAFA',
                        margin: 0,
                        letterSpacing: '-0.015em',
                      }}>
                        {section.title}
                      </h3>
                    </header>

                    {/* Items */}
                    <div style={{ fontSize: 13.5, lineHeight: 1.65, color: '#A8A8A8' }}>
                      {section.items.map((item, i) => {
                        if (item.trim() === '') return <div key={i} style={{ height: 10 }} />

                        if (isBandLabel(item)) {
                          return (
                            <div
                              key={i}
                              style={{
                                fontSize: 10,
                                letterSpacing: '0.16em',
                                fontWeight: 600,
                                color: a,
                                marginTop: 14,
                                marginBottom: 8,
                                textTransform: 'uppercase',
                                opacity: 0.8,
                              }}
                            >
                              {item.replace(/—/g, '').trim()}
                            </div>
                          )
                        }

                        if (isPlaceholder(item)) {
                          // "Awaiting input" chip treatment
                          return (
                            <div
                              key={i}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 8,
                                padding: '4px 10px',
                                margin: '3px 4px 3px 0',
                                background: 'rgba(251,191,36,0.06)',
                                border: '1px dashed rgba(251,191,36,0.3)',
                                borderRadius: 6,
                                fontSize: 12,
                                color: 'rgba(251,191,36,0.85)',
                                fontStyle: 'italic',
                                letterSpacing: '0',
                              }}
                            >
                              <span style={{
                                width: 5, height: 5, borderRadius: '50%',
                                background: '#FBBF24',
                                opacity: 0.7,
                                animation: 'pulse 2s ease-in-out infinite',
                                flexShrink: 0,
                              }} />
                              {item}
                            </div>
                          )
                        }

                        return (
                          <div
                            key={i}
                            style={{
                              padding: '2px 0',
                              color: '#C8C8C8',
                            }}
                          >
                            {item}
                          </div>
                        )
                      })}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* ===================================================================
          FOOTER
          =================================================================== */}
      <footer style={{
        position: 'relative',
        zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        marginTop: 80,
        padding: '40px 48px 60px',
      }}>
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          fontSize: 12,
          color: '#666666',
        }}>
          <div>SuccessUpgrade.ai · Client Blueprint Template</div>
          <div>Clone · Fill · Deploy</div>
        </div>
      </footer>

      {/* Pulse keyframes — inline so the file stays portable */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </main>
  )
}

const codeStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  padding: '2px 6px',
  borderRadius: 4,
  fontSize: 12.5,
  fontFamily: '"JetBrains Mono", "SF Mono", monospace',
  color: '#E5E5E5',
}
