'use client'

import { useState, useEffect, useCallback, useRef, ReactNode } from 'react'
import { rows, BLUEPRINT_TITLE } from '../blueprint/data'
import { getAllFixItemsFlat, getFixItemsByBand, FixItem, SectionFixGroup } from './fixItems'

// ---------------------------------------------------------------------------
// Color tokens (same as public /blueprint page)
// ---------------------------------------------------------------------------
const accent: Record<string, string> = {
  blue: '#60A5FA',
  green: '#34D399',
  orange: '#FB923C',
  red: '#F87171',
  violet: '#A78BFA',
  yellow: '#FBBF24',
  grey: '#A3A3A3',
  white: '#E5E5E5',
}

const bandAccentMap: Record<string, string> = {
  'HIGH LEVEL': '#A78BFA',
  'FOUR DEPARTMENTS': '#60A5FA',
  'TECH STACK': '#4ADE80',
  'ASSETS': '#FB923C',
  'KPI': '#FBBF24',
  'FUNNELS': '#38BDF8',
  'COMMUNITY': '#A78BFA',
}

function getBandAccent(title?: string): string {
  if (!title) return '#FBBF24'
  const upper = title.toUpperCase()
  for (const [key, color] of Object.entries(bandAccentMap)) {
    if (upper.includes(key)) return color
  }
  return '#FBBF24'
}

const GAP_LABEL_KEYWORDS = ['GAP', 'GAPS', 'BOTTLENECK', 'FIX', 'MISSING', 'CAUTION']
const isBandLabel = (s: string) => s.startsWith('\u2014') && s.endsWith('\u2014')

// ---------------------------------------------------------------------------
// localStorage persistence
// ---------------------------------------------------------------------------
const STORAGE_PREFIX = 'internal-blueprint'

function loadChecked(id: string): boolean {
  try { return localStorage.getItem(`${STORAGE_PREFIX}:${id}:checked`) === '1' }
  catch { return false }
}
function saveChecked(id: string, val: boolean) {
  try { localStorage.setItem(`${STORAGE_PREFIX}:${id}:checked`, val ? '1' : '0') }
  catch { /* noop */ }
}
function loadNotes(id: string): string {
  try { return localStorage.getItem(`${STORAGE_PREFIX}:${id}:notes`) || '' }
  catch { return '' }
}
function saveNotes(id: string, val: string) {
  try { localStorage.setItem(`${STORAGE_PREFIX}:${id}:notes`, val) }
  catch { /* noop */ }
}

// ---------------------------------------------------------------------------
// Static data — computed once at module level
// ---------------------------------------------------------------------------
const ALL_FIX_ITEMS = getAllFixItemsFlat()
const FIX_BY_BAND = getFixItemsByBand()
const TOTAL_ITEMS = ALL_FIX_ITEMS.length

// ---------------------------------------------------------------------------
// ChecklistItem
// ---------------------------------------------------------------------------
function ChecklistItem({
  item, checked, notes, onToggle, onNotesChange,
}: {
  item: FixItem
  checked: boolean
  notes: string
  onToggle: () => void
  onNotesChange: (val: string) => void
}) {
  const [showNotes, setShowNotes] = useState(!!notes)
  const taRef = useRef<HTMLTextAreaElement>(null)

  const autoResize = useCallback(() => {
    const ta = taRef.current
    if (ta) { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px' }
  }, [])

  useEffect(() => { if (showNotes) autoResize() }, [showNotes, autoResize])

  return (
    <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}>
        <div
          onClick={(e) => { e.preventDefault(); onToggle() }}
          style={{
            width: 18, height: 18, borderRadius: 4, flexShrink: 0, marginTop: 2,
            border: `2px solid ${checked ? '#FBBF24' : 'rgba(255,255,255,0.2)'}`,
            background: checked ? '#FBBF24' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.15s ease',
          }}
        >
          {checked && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span
            onClick={(e) => { e.preventDefault(); setShowNotes(v => !v) }}
            style={{
              fontSize: 13, lineHeight: 1.5,
              color: checked ? '#666' : '#C8C8C8',
              textDecoration: checked ? 'line-through' : 'none',
              transition: 'color 0.15s ease',
            }}
          >
            {item.label}
          </span>
        </div>
      </label>
      {showNotes && (
        <textarea
          ref={taRef}
          value={notes}
          onChange={(e) => { onNotesChange(e.target.value); autoResize() }}
          placeholder="Add notes, links, or status..."
          style={{
            width: '100%', marginTop: 8, padding: '8px 10px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)', borderRadius: 6,
            color: '#A8A8A8', fontSize: 12, lineHeight: 1.5,
            fontFamily: 'inherit', resize: 'none', outline: 'none',
            boxSizing: 'border-box', minHeight: 36, overflow: 'hidden',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(251,191,36,0.3)' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
        />
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// ChecklistPanel — renders fix groups for a band
// ---------------------------------------------------------------------------
function ChecklistPanel({
  groups, checks, notesState, onToggle, onNotesChange, title,
}: {
  groups: SectionFixGroup[]
  checks: Record<string, boolean>
  notesState: Record<string, string>
  onToggle: (id: string) => void
  onNotesChange: (id: string, val: string) => void
  title?: string
}) {
  if (groups.length === 0) return null

  return (
    <div style={{
      background: 'linear-gradient(180deg, rgba(20,20,22,0.9), rgba(14,14,16,0.9))',
      border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, overflow: 'hidden',
    }}>
      {title && (
        <div style={{
          padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
          fontSize: 11, letterSpacing: '0.12em', fontWeight: 600,
          color: '#F87171', textTransform: 'uppercase',
        }}>
          {title}
        </div>
      )}
      {groups.map(group => (
        <div key={group.sectionId}>
          <div style={{
            padding: '10px 16px 6px', fontSize: 11, letterSpacing: '0.1em',
            fontWeight: 600, color: '#FBBF24', textTransform: 'uppercase', opacity: 0.8,
          }}>
            {group.sectionTitle}
          </div>
          {group.items.map(item => (
            <ChecklistItem
              key={item.id}
              item={item}
              checked={!!checks[item.id]}
              notes={notesState[item.id] || ''}
              onToggle={() => onToggle(item.id)}
              onNotesChange={(val) => onNotesChange(item.id, val)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Controlled accordion that reports toggle state to parent
// ---------------------------------------------------------------------------
function ControlledAccordion({
  title, bandNumber, accentColor = '#FBBF24', isOpen, onToggle, children,
}: {
  title?: string; bandNumber?: number; accentColor?: string
  isOpen: boolean; onToggle: () => void; children: ReactNode
}) {
  if (!title) return <>{children}</>
  const cleanTitle = title.replace(/^\S+\s+/, '')

  return (
    <div className="accordion-band">
      <button className="accordion-trigger" onClick={onToggle} aria-expanded={isOpen}>
        <div className="accordion-trigger-left">
          {bandNumber != null && (
            <span className="accordion-band-number" style={{ color: accentColor }}>
              {String(bandNumber).padStart(2, '0')}
            </span>
          )}
          <span className="accordion-band-title">{cleanTitle}</span>
        </div>
        <svg
          className={`accordion-chevron ${isOpen ? 'open' : ''}`}
          width="20" height="20" viewBox="0 0 20 20" fill="none"
          style={{ color: accentColor }}
        >
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function InternalBlueprintDropdowns() {
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [openBand, setOpenBand] = useState<number | null>(0)
  const [isMobile, setIsMobile] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage
  useEffect(() => {
    const c: Record<string, boolean> = {}
    const n: Record<string, string> = {}
    for (const item of ALL_FIX_ITEMS) {
      c[item.id] = loadChecked(item.id)
      n[item.id] = loadNotes(item.id)
    }
    setChecks(c)
    setNotes(n)
    setHydrated(true)
  }, [])

  // Responsive
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 769)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleToggle = useCallback((id: string) => {
    setChecks(prev => {
      const next = { ...prev, [id]: !prev[id] }
      saveChecked(id, next[id])
      return next
    })
  }, [])

  const handleNotesChange = useCallback((id: string, val: string) => {
    setNotes(prev => {
      const next = { ...prev, [id]: val }
      saveNotes(id, val)
      return next
    })
  }, [])

  const checkedCount = hydrated ? Object.values(checks).filter(Boolean).length : 0
  const activeBandGroups = openBand !== null ? (FIX_BY_BAND.get(openBand) || []) : []

  return (
    <main style={{
      background: '#0A0A0A', minHeight: '100vh', color: '#EDEDED',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      letterSpacing: '-0.01em',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 1200, height: 600,
        background: 'radial-gradient(ellipse at center top, rgba(167,139,250,0.10), transparent 60%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ------------------------------------------------------------------ */}
      {/*  HEADER + PROGRESS                                                 */}
      {/* ------------------------------------------------------------------ */}
      <header className="mobile-header" style={{
        position: 'relative', zIndex: 1, maxWidth: 1200,
        margin: '0 auto', padding: '100px 48px 40px', textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: 999,
          fontSize: 12, color: '#A3A3A3', marginBottom: 24, letterSpacing: '0.02em',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: '#F87171', boxShadow: '0 0 8px rgba(248,113,113,0.6)',
          }} />
          Internal Blueprint &middot; Honest Version
        </div>

        <h1 style={{
          fontSize: 'clamp(28px, 5vw, 56px)', fontWeight: 600, lineHeight: 1.08,
          margin: '0 0 16px', letterSpacing: '-0.04em',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #B8B8B8 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          {BLUEPRINT_TITLE}
        </h1>

        {/* Progress bar */}
        <div style={{
          maxWidth: 480, margin: '32px auto 0', padding: '20px 24px',
          background: 'rgba(20,20,22,0.6)', border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 12, backdropFilter: 'blur(20px)',
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
          }}>
            <span style={{
              fontSize: 11, letterSpacing: '0.12em', fontWeight: 600,
              color: '#F87171', textTransform: 'uppercase',
            }}>
              Red Items Addressed
            </span>
            <span style={{
              fontSize: 14, fontWeight: 600,
              color: checkedCount === TOTAL_ITEMS ? '#34D399' : '#FBBF24',
            }}>
              {checkedCount} / {TOTAL_ITEMS}
            </span>
          </div>
          <div style={{
            height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${TOTAL_ITEMS > 0 ? (checkedCount / TOTAL_ITEMS) * 100 : 0}%`,
              background: checkedCount === TOTAL_ITEMS
                ? 'linear-gradient(90deg, #34D399, #22D3EE)'
                : 'linear-gradient(90deg, #FBBF24, #FB923C)',
              borderRadius: 3, transition: 'width 0.3s ease',
            }} />
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*  CONTENT: dropdowns (left) + checklist (right)                     */}
      {/* ------------------------------------------------------------------ */}
      <div className="mobile-section" style={{
        position: 'relative', zIndex: 1, maxWidth: 1400,
        margin: '0 auto', padding: '0 48px 80px',
      }}>
        <div className="internal-layout">
          {/* LEFT — Accordion bands with all items */}
          <div className="internal-left">
            {rows.map((row, rowIndex) => (
              <section key={rowIndex} style={{ marginBottom: 8 }}>
                <ControlledAccordion
                  title={row.bandTitle}
                  bandNumber={rowIndex + 1}
                  accentColor={getBandAccent(row.bandTitle)}
                  isOpen={openBand === rowIndex}
                  onToggle={() => setOpenBand(openBand === rowIndex ? null : rowIndex)}
                >
                  <div>
                    <div className="responsive-grid">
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
                              borderRadius: 14, padding: '28px 24px 32px',
                              position: 'relative', overflow: 'hidden',
                            }}
                          >
                            {/* Top accent bar */}
                            <div style={{
                              position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                              background: `linear-gradient(90deg, ${a}, transparent 70%)`, opacity: 0.6,
                            }} />

                            <header style={{ marginBottom: 24 }}>
                              <div style={{
                                fontSize: 10, letterSpacing: '0.16em', fontWeight: 600,
                                color: a, marginBottom: 8, textTransform: 'uppercase', opacity: 0.85,
                              }}>
                                {section.id.replace(/-/g, ' \u00B7 ')}
                              </div>
                              <h3 style={{
                                fontSize: 17, fontWeight: 600, color: '#FAFAFA',
                                margin: 0, letterSpacing: '-0.015em',
                              }}>
                                {section.title}
                              </h3>
                            </header>

                            <div style={{ fontSize: 13.5, lineHeight: 1.65, color: '#A8A8A8' }}>
                              {section.items.map((item, i) => {
                                if (item.trim() === '') return <div key={i} style={{ height: 10 }} />

                                const isRed = item.includes('\uD83D\uDD34')
                                const isWarning = item.trim().startsWith('\u26A0')

                                if (isBandLabel(item)) {
                                  const hasGap = GAP_LABEL_KEYWORDS.some(k => item.toUpperCase().includes(k))
                                  return (
                                    <div key={i} style={{
                                      fontSize: 10, letterSpacing: '0.16em', fontWeight: 600,
                                      color: hasGap ? '#F87171' : a,
                                      marginTop: 14, marginBottom: 8,
                                      textTransform: 'uppercase', opacity: 0.8,
                                    }}>
                                      {item.replace(/\u2014/g, '').trim()}
                                    </div>
                                  )
                                }

                                return (
                                  <div key={i} style={{
                                    padding: '2px 0',
                                    color: isRed ? '#F87171' : isWarning ? '#FBBF24' : '#C8C8C8',
                                    fontWeight: isRed ? 500 : 400,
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

                    {/* MOBILE: inline checklist below cards */}
                    {isMobile && FIX_BY_BAND.get(rowIndex) && (
                      <div style={{ marginTop: 16 }}>
                        <ChecklistPanel
                          groups={FIX_BY_BAND.get(rowIndex)!}
                          checks={checks}
                          notesState={notes}
                          onToggle={handleToggle}
                          onNotesChange={handleNotesChange}
                          title="Red Items \u2014 This Section"
                        />
                      </div>
                    )}
                  </div>
                </ControlledAccordion>
              </section>
            ))}
          </div>

          {/* RIGHT — Sticky checklist panel (desktop only) */}
          <div className="internal-right">
            {activeBandGroups.length > 0 ? (
              <ChecklistPanel
                groups={activeBandGroups}
                checks={checks}
                notesState={notes}
                onToggle={handleToggle}
                onNotesChange={handleNotesChange}
                title="Red Items \u2014 Fix Checklist"
              />
            ) : (
              <div style={{
                padding: '40px 24px', textAlign: 'center',
                background: 'rgba(20,20,22,0.6)',
                border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14,
              }}>
                <div style={{ fontSize: 13, color: '#666', lineHeight: 1.6 }}>
                  Expand a section to see its red items here.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        position: 'relative', zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', fontSize: 12,
          color: '#666666', textAlign: 'center',
        }}>
          SuccessUpgrade.ai &middot; Internal Operating Doc &middot; Not for public distribution
        </div>
      </footer>
    </main>
  )
}
