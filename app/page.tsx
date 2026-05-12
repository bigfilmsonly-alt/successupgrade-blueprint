import { rows, BLUEPRINT_TITLE, BLUEPRINT_SUBTITLE } from './blueprint/data'
import Link from 'next/link'

// Color tokens for the polished landing version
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

export default function HomePage() {
  return (
    <main style={mainStyle}>
      {/* ==== SUBTLE BACKGROUND GRID ==== */}
      <div style={gridBgStyle} aria-hidden="true" />

      {/* ==== HEADER ==== */}
      <header style={headerStyle}>
        <div style={headerInnerStyle}>
          <div style={breadcrumbStyle}>SUCCESSUPGRADE.AI / OPERATING SYSTEM / v1.0</div>
          <h1 style={titleStyle}>{BLUEPRINT_TITLE}</h1>
          <p style={subtitleStyle}>{BLUEPRINT_SUBTITLE}</p>
          <div style={metaStyle}>
            <span style={metaItemStyle}>STATUS · OPERATIONAL</span>
            <span style={metaItemStyle}>UPDATED · MAY 12 2026</span>
            <span style={metaItemStyle}>SCOPE · INTERNAL</span>
            <Link href="/blueprint" style={canvasLinkStyle}>
              ↗ OPEN INTERACTIVE CANVAS
            </Link>
          </div>
        </div>
      </header>

      {/* ==== BANDS ==== */}
      {rows.map((row, rowIndex) => (
        <section key={rowIndex} style={bandStyle}>
          {row.bandTitle && (
            <div style={bandHeaderStyle}>
              <span style={bandTitleStyle}>{row.bandTitle}</span>
              <span style={bandRuleStyle} />
            </div>
          )}

          <div style={getRowGridStyle(row.sections)}>
            {row.sections.map((section) => {
              const tokens = colorTokens[section.color] || colorTokens.grey
              const span = section.span || 1
              return (
                <article
                  key={section.id}
                  style={{
                    ...sectionCardStyle,
                    gridColumn: `span ${span}`,
                    borderColor: tokens.border,
                    boxShadow: `inset 0 0 60px ${tokens.glow}`,
                  }}
                >
                  <header style={sectionHeaderStyle}>
                    <span style={{ ...sectionIdStyle, color: tokens.accent }}>
                      {section.id.toUpperCase().replace(/-/g, ' · ')}
                    </span>
                    <h2 style={sectionTitleStyle}>{section.title}</h2>
                  </header>
                  <div style={sectionBodyStyle}>
                    {section.items.map((item, i) => {
                      // Items starting with — or ✅ or 🔴 etc get special styling
                      const isLabel = item.startsWith('—') && item.endsWith('—')
                      const isCheck = item.startsWith('✅')
                      const isAlert = item.startsWith('🔴')
                      const isBolt = item.startsWith('⚡')
                      const isTarget = item.startsWith('🎯')
                      const isLock = item.startsWith('🔒')
                      const isWarn = item.startsWith('⚠️')
                      const isEmpty = item.trim() === ''

                      if (isEmpty) return <div key={i} style={{ height: 8 }} />
                      if (isLabel) {
                        return (
                          <div key={i} style={{ ...labelStyle, color: tokens.accent }}>
                            {item.replace(/—/g, '').trim()}
                          </div>
                        )
                      }
                      if (isCheck || isAlert || isBolt || isTarget || isLock || isWarn) {
                        return (
                          <div key={i} style={statusItemStyle}>
                            {item}
                          </div>
                        )
                      }
                      return (
                        <div key={i} style={itemStyle}>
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

      {/* ==== FOOTER ==== */}
      <footer style={footerStyle}>
        <div style={footerInnerStyle}>
          <div style={footerColStyle}>
            <div style={footerLabelStyle}>OPERATING SYSTEM</div>
            <div style={footerValueStyle}>SuccessUpgrade.ai Blueprint v1.0</div>
          </div>
          <div style={footerColStyle}>
            <div style={footerLabelStyle}>BUILT WITH</div>
            <div style={footerValueStyle}>Next.js · tldraw · Vercel</div>
          </div>
          <div style={footerColStyle}>
            <div style={footerLabelStyle}>STATUS</div>
            <div style={footerValueStyle}>Living document — updated continuously</div>
          </div>
        </div>
      </footer>
    </main>
  )
}

// =============================================================================
// STYLES (inline for portability — no Tailwind dependency)
// =============================================================================

const mainStyle: React.CSSProperties = {
  background: '#0A0A0B',
  minHeight: '100vh',
  color: '#E5E5E5',
  fontFamily:
    '"JetBrains Mono", "SF Mono", Consolas, monospace, ui-monospace, "Liberation Mono"',
  position: 'relative',
  overflow: 'hidden',
}

const gridBgStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  backgroundImage:
    'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
  backgroundSize: '40px 40px',
  pointerEvents: 'none',
  zIndex: 0,
}

const headerStyle: React.CSSProperties = {
  position: 'relative',
  zIndex: 1,
  borderBottom: '1px solid #1F1F22',
  padding: '64px 0 48px',
}

const headerInnerStyle: React.CSSProperties = {
  maxWidth: 1400,
  margin: '0 auto',
  padding: '0 32px',
}

const breadcrumbStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: '0.2em',
  color: '#737373',
  marginBottom: 24,
  textTransform: 'uppercase',
}

const titleStyle: React.CSSProperties = {
  fontFamily:
    '"Söhne Breit", "Bebas Neue", "Anton", "Inter", system-ui, sans-serif',
  fontSize: 'clamp(36px, 5vw, 64px)',
  fontWeight: 800,
  lineHeight: 1.05,
  letterSpacing: '-0.02em',
  color: '#FAFAFA',
  margin: 0,
  marginBottom: 16,
}

const subtitleStyle: React.CSSProperties = {
  fontSize: 18,
  fontStyle: 'italic',
  color: '#FBBF24',
  margin: 0,
  marginBottom: 32,
  letterSpacing: '0.02em',
}

const metaStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 24,
  alignItems: 'center',
}

const metaItemStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: '0.15em',
  color: '#A3A3A3',
  fontFamily: '"JetBrains Mono", monospace',
}

const canvasLinkStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: '0.15em',
  color: '#FBBF24',
  textDecoration: 'none',
  border: '1px solid #FBBF24',
  padding: '8px 14px',
  marginLeft: 'auto',
  fontFamily: '"JetBrains Mono", monospace',
}

const bandStyle: React.CSSProperties = {
  position: 'relative',
  zIndex: 1,
  maxWidth: 1400,
  margin: '0 auto',
  padding: '48px 32px',
}

const bandHeaderStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 20,
  marginBottom: 28,
}

const bandTitleStyle: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.25em',
  color: '#FBBF24',
  textTransform: 'uppercase',
  fontFamily: '"JetBrains Mono", monospace',
  fontWeight: 600,
  whiteSpace: 'nowrap',
}

const bandRuleStyle: React.CSSProperties = {
  flex: 1,
  height: 1,
  background:
    'linear-gradient(90deg, rgba(251,191,36,0.5), rgba(251,191,36,0))',
}

const getRowGridStyle = (sections: any[]): React.CSSProperties => {
  // Count total span — if all fit in 4 columns, use 4-col grid
  const totalSpan = sections.reduce((sum, s) => sum + (s.span || 1), 0)
  const cols = totalSpan <= 4 ? 4 : Math.max(...sections.map((s) => s.span || 1))
  return {
    display: 'grid',
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gap: 20,
  }
}

const sectionCardStyle: React.CSSProperties = {
  background: 'rgba(20,20,22,0.85)',
  border: '1px solid #404040',
  borderRadius: 4,
  padding: '20px 22px',
  position: 'relative',
  minHeight: 180,
}

const sectionHeaderStyle: React.CSSProperties = {
  marginBottom: 18,
  paddingBottom: 12,
  borderBottom: '1px solid rgba(255,255,255,0.08)',
}

const sectionIdStyle: React.CSSProperties = {
  fontSize: 9,
  letterSpacing: '0.2em',
  fontWeight: 600,
  fontFamily: '"JetBrains Mono", monospace',
  display: 'block',
  marginBottom: 6,
}

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: '"Söhne Breit", "Bebas Neue", "Anton", system-ui, sans-serif',
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '0.01em',
  color: '#FAFAFA',
  margin: 0,
  lineHeight: 1.2,
}

const sectionBodyStyle: React.CSSProperties = {
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: 12,
  lineHeight: 1.6,
  color: '#D4D4D4',
}

const labelStyle: React.CSSProperties = {
  fontSize: 10,
  letterSpacing: '0.18em',
  fontWeight: 700,
  textTransform: 'uppercase',
  marginTop: 8,
  marginBottom: 4,
  fontFamily: '"JetBrains Mono", monospace',
}

const statusItemStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 500,
  color: '#FAFAFA',
  padding: '2px 0',
}

const itemStyle: React.CSSProperties = {
  fontSize: 12,
  color: '#A3A3A3',
  padding: '1px 0',
}

const footerStyle: React.CSSProperties = {
  position: 'relative',
  zIndex: 1,
  borderTop: '1px solid #1F1F22',
  padding: '40px 0',
  marginTop: 60,
}

const footerInnerStyle: React.CSSProperties = {
  maxWidth: 1400,
  margin: '0 auto',
  padding: '0 32px',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 32,
}

const footerColStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
}

const footerLabelStyle: React.CSSProperties = {
  fontSize: 10,
  letterSpacing: '0.2em',
  color: '#737373',
  fontFamily: '"JetBrains Mono", monospace',
}

const footerValueStyle: React.CSSProperties = {
  fontSize: 13,
  color: '#E5E5E5',
  fontFamily: '"JetBrains Mono", monospace',
}
