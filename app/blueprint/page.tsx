import { publicRows } from './publicData'
import { BLUEPRINT_TITLE, BLUEPRINT_SUBTITLE } from './data'

// =============================================================================
// COLOR TOKENS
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

const isBandLabel = (s: string) => s.startsWith('—') && s.endsWith('—')

export default function PublicBlueprintPage() {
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
      {/* Ambient glow */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '1200px',
        height: '600px',
        background: 'radial-gradient(ellipse at center top, rgba(167,139,250,0.10), transparent 60%)',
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
        {/* Eyebrow */}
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
          Live Business Blueprint · SuccessUpgrade.ai
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(44px, 6vw, 76px)',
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
          {BLUEPRINT_TITLE}
        </h1>

        <p style={{
          fontSize: 'clamp(17px, 1.6vw, 21px)',
          color: '#999999',
          maxWidth: 680,
          margin: '0 auto 48px',
          lineHeight: 1.5,
          fontWeight: 400,
        }}>
          {BLUEPRINT_SUBTITLE}
        </p>

        {/* CTA card */}
        <div style={{
          maxWidth: 680,
          margin: '0 auto',
          padding: '32px 36px',
          background: 'rgba(20,20,22,0.6)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 14,
          backdropFilter: 'blur(20px)',
        }}>
          <div style={{
            fontSize: 11,
            letterSpacing: '0.15em',
            color: '#FBBF24',
            fontWeight: 600,
            marginBottom: 12,
            textTransform: 'uppercase',
          }}>
            Want this for your business?
          </div>
          <p style={{
            fontSize: 15.5,
            lineHeight: 1.6,
            color: '#C8C8C8',
            margin: '0 0 24px',
          }}>
            We map your entire business in a 90-minute Blueprint Session — every offer, funnel, system, and gap — and deploy it live to your domain. Then we build what's missing.
          </p>
          <a
            href="https://successupgrade.ai"
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: 'linear-gradient(180deg, #FAFAFA, #E5E5E5)',
              color: '#0A0A0A',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '-0.005em',
            }}
          >
            Book Your Blueprint Session →
          </a>
        </div>
      </header>

      {/* ===================================================================
          BANDS — driven by publicRows (red flags already stripped)
          =================================================================== */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {publicRows.map((row, rowIndex) => (
          <section key={rowIndex} style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '60px 48px',
          }}>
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

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 16,
            }}>
              {row.sections.map((section) => {
                const a = accent[section.color] || accent.grey
                const span = section.span || 1

                // Skip sections that ended up empty after stripping
                if (section.items.length === 0) return null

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
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: 0, left: 0, right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, ${a}, transparent 70%)`,
                      opacity: 0.6,
                    }} />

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

      {/* Closing CTA */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: 720,
        margin: '40px auto',
        padding: '60px 48px 100px',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontSize: 'clamp(28px, 3.5vw, 42px)',
          fontWeight: 600,
          color: '#FAFAFA',
          margin: '0 0 16px',
          letterSpacing: '-0.03em',
        }}>
          Ready for yours?
        </h2>
        <p style={{
          fontSize: 17,
          color: '#999999',
          margin: '0 0 32px',
          lineHeight: 1.5,
        }}>
          Map your business. Find the leaks. Build the system.
        </p>
        <a
          href="https://successupgrade.ai"
          style={{
            display: 'inline-block',
            padding: '14px 28px',
            background: 'linear-gradient(180deg, #FAFAFA, #E5E5E5)',
            color: '#0A0A0A',
            borderRadius: 8,
            fontSize: 15,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Book Your Blueprint Session →
        </a>
      </section>

      <footer style={{
        position: 'relative',
        zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 48px',
      }}>
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          fontSize: 12,
          color: '#666666',
          textAlign: 'center',
        }}>
          SuccessUpgrade.ai · Your Next Level is Not Luck. It is a System.
        </div>
      </footer>
    </main>
  )
}
