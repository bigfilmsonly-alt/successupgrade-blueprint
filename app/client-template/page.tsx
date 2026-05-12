import { clientRows, CLIENT_BLUEPRINT_TITLE, CLIENT_BLUEPRINT_SUBTITLE } from './data'

const colorTokens: Record<string, { border: string; accent: string; glow: string }> = {
  blue:   { border: '#1e40af', accent: '#60a5fa', glow: 'rgba(96,165,250,0.15)' },
  green:  { border: '#15803d', accent: '#4ade80', glow: 'rgba(74,222,128,0.15)' },
  orange: { border: '#c2410c', accent: '#fb923c', glow: 'rgba(251,146,60,0.15)' },
  red:    { border: '#b91c1c', accent: '#f87171', glow: 'rgba(248,113,113,0.15)' },
  violet: { border: '#6d28d9', accent: '#a78bfa', glow: 'rgba(167,139,250,0.15)' },
  yellow: { border: '#a16207', accent: '#fbbf24', glow: 'rgba(251,191,36,0.18)' },
  grey:   { border: '#404040', accent: '#a3a3a3', glow: 'rgba(163,163,163,0.10)' },
  white:  { border: '#525252', accent: '#e5e5e5', glow: 'rgba(229,229,229,0.10)' },
}

export default function ClientTemplatePage() {
  return (
    <main style={{
      background: '#0A0A0B',
      minHeight: '100vh',
      color: '#E5E5E5',
      fontFamily: '"JetBrains Mono", "SF Mono", monospace',
      position: 'relative',
    }}>
      <div style={{
        position: 'fixed', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px', pointerEvents: 'none', zIndex: 0,
      }} />

      <header style={{ position: 'relative', zIndex: 1, borderBottom: '1px solid #1F1F22', padding: '64px 0 48px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
          <div style={{
            fontSize: 11, letterSpacing: '0.2em', color: '#FBBF24', marginBottom: 12,
            textTransform: 'uppercase', fontWeight: 600,
          }}>
            ⚙ CLIENT TEMPLATE · BLANK SHELL · CLONE THIS FILE
          </div>
          <div style={{ fontSize: 11, letterSpacing: '0.2em', color: '#737373', marginBottom: 24 }}>
            SUCCESSUPGRADE.AI / CLIENT BLUEPRINT TEMPLATE
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 4.5vw, 56px)', fontWeight: 800,
            color: '#FAFAFA', margin: 0, marginBottom: 16, letterSpacing: '-0.02em',
            fontFamily: '"Söhne Breit", "Bebas Neue", system-ui, sans-serif',
          }}>
            {CLIENT_BLUEPRINT_TITLE}
          </h1>
          <p style={{ fontSize: 16, fontStyle: 'italic', color: '#FBBF24', marginBottom: 24 }}>
            {CLIENT_BLUEPRINT_SUBTITLE}
          </p>
          <div style={{
            background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.3)',
            padding: 16, borderRadius: 4, marginTop: 16, fontSize: 13, lineHeight: 1.6,
          }}>
            <strong style={{ color: '#FBBF24' }}>USAGE:</strong> This is the blank template
            shell for any new client engagement. To use:<br/>
            1. Duplicate <code>app/client-template/data.ts</code> as <code>app/clients/[client-name]/data.ts</code><br/>
            2. Conduct the 5-section Blueprint Session founder interview<br/>
            3. Replace every <code>[PLACEHOLDER]</code> with the client's real answers<br/>
            4. Deploy to <code>[client].com/blueprint</code> or a subdomain
          </div>
        </div>
      </header>

      {clientRows.map((row, rowIndex) => (
        <section key={rowIndex} style={{ position: 'relative', zIndex: 1, maxWidth: 1400, margin: '0 auto', padding: '48px 32px' }}>
          {row.bandTitle && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
              <span style={{
                fontSize: 12, letterSpacing: '0.25em', color: '#FBBF24',
                textTransform: 'uppercase', fontWeight: 600, whiteSpace: 'nowrap',
              }}>
                {row.bandTitle}
              </span>
              <span style={{
                flex: 1, height: 1,
                background: 'linear-gradient(90deg, rgba(251,191,36,0.5), rgba(251,191,36,0))',
              }} />
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 20,
          }}>
            {row.sections.map((section) => {
              const tokens = colorTokens[section.color] || colorTokens.grey
              const span = section.span || 1
              return (
                <article key={section.id} style={{
                  gridColumn: `span ${span}`,
                  background: 'rgba(20,20,22,0.85)',
                  border: `1px dashed ${tokens.border}`,
                  borderRadius: 4, padding: '20px 22px', minHeight: 180,
                  boxShadow: `inset 0 0 60px ${tokens.glow}`,
                }}>
                  <header style={{ marginBottom: 18, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{
                      fontSize: 9, letterSpacing: '0.2em', fontWeight: 600,
                      color: tokens.accent, display: 'block', marginBottom: 6,
                    }}>
                      {section.id.toUpperCase().replace(/-/g, ' · ')}
                    </span>
                    <h2 style={{
                      fontSize: 18, fontWeight: 700, color: '#FAFAFA', margin: 0,
                      fontFamily: '"Söhne Breit", "Bebas Neue", system-ui, sans-serif',
                    }}>
                      {section.title}
                    </h2>
                  </header>
                  <div style={{ fontSize: 12, lineHeight: 1.6, color: '#A3A3A3' }}>
                    {section.items.map((item, i) => {
                      const isPlaceholder = item.includes('[') && item.includes(']')
                      const isLabel = item.startsWith('—') && item.endsWith('—')
                      const isEmpty = item.trim() === ''
                      if (isEmpty) return <div key={i} style={{ height: 8 }} />
                      if (isLabel) {
                        return (
                          <div key={i} style={{
                            fontSize: 10, letterSpacing: '0.18em', fontWeight: 700,
                            color: tokens.accent, marginTop: 8, marginBottom: 4,
                            textTransform: 'uppercase',
                          }}>
                            {item.replace(/—/g, '').trim()}
                          </div>
                        )
                      }
                      return (
                        <div key={i} style={{
                          padding: '1px 0',
                          color: isPlaceholder ? '#FBBF24' : '#D4D4D4',
                          fontStyle: isPlaceholder ? 'italic' : 'normal',
                          opacity: isPlaceholder ? 0.7 : 1,
                        }}>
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

      <footer style={{ borderTop: '1px solid #1F1F22', padding: '40px 32px', marginTop: 60 }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', fontSize: 12, color: '#737373' }}>
          Template version — clone this file, fill in real client answers, deploy to their subdomain.
        </div>
      </footer>
    </main>
  )
}
