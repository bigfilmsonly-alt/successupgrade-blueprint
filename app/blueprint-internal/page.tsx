'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Load the tldraw canvas the same way the old /blueprint route did.
// (We copy BlueprintCanvas.tsx from app/blueprint/ — it stays where it is,
// we just import from there.)
const BlueprintCanvas = dynamic(
  () => import('../blueprint/BlueprintCanvas'),
  { ssr: false }
)

// =============================================================================
// ⚠️ CHANGE THIS PASSWORD before deploying to production
// =============================================================================
const INTERNAL_PASSWORD = 'blueprintinternal'
const STORAGE_KEY = 'su-internal-unlocked'

export default function InternalBlueprintPage() {
  const [unlocked, setUnlocked] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)

  // Remember unlock state across refreshes (sessionStorage, this tab only)
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(STORAGE_KEY) === '1') setUnlocked(true)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input === INTERNAL_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setUnlocked(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  if (unlocked) return <BlueprintCanvas />

  return (
    <main style={{
      minHeight: '100vh',
      background: '#0A0A0A',
      color: '#EDEDED',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    }}>
      <div style={{
        width: '100%',
        maxWidth: 420,
        padding: '40px 36px',
        background: 'linear-gradient(180deg, rgba(20,20,22,0.9), rgba(14,14,16,0.9))',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{
          fontSize: 11,
          letterSpacing: '0.18em',
          color: '#FBBF24',
          textTransform: 'uppercase',
          fontWeight: 600,
          marginBottom: 10,
        }}>
          🔒 Internal Access Required
        </div>
        <h1 style={{
          fontSize: 24,
          fontWeight: 600,
          color: '#FAFAFA',
          margin: '0 0 8px',
          letterSpacing: '-0.02em',
        }}>
          SuccessUpgrade.ai
        </h1>
        <p style={{
          fontSize: 14,
          color: '#888888',
          margin: '0 0 28px',
          lineHeight: 1.5,
        }}>
          This is the honest internal operating doc — not for public eyes.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(false) }}
            placeholder="Enter password"
            autoFocus
            style={{
              width: '100%',
              padding: '12px 14px',
              background: '#0F0F11',
              border: `1px solid ${error ? '#F87171' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 8,
              color: '#FAFAFA',
              fontSize: 15,
              fontFamily: 'inherit',
              outline: 'none',
              boxSizing: 'border-box',
              marginBottom: 16,
            }}
          />
          {error && (
            <div style={{
              fontSize: 13,
              color: '#F87171',
              marginTop: -8,
              marginBottom: 16,
            }}>
              Wrong password.
            </div>
          )}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px 14px',
              background: 'linear-gradient(180deg, #FAFAFA, #E5E5E5)',
              color: '#0A0A0A',
              border: 'none',
              borderRadius: 8,
              fontSize: 14.5,
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '-0.005em',
            }}
          >
            Unlock
          </button>
        </form>
      </div>
    </main>
  )
}