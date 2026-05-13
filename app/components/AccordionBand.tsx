'use client'

import { useState, ReactNode } from 'react'

export default function AccordionBand({
  title,
  bandNumber,
  accentColor = '#FBBF24',
  defaultOpen = false,
  children,
}: {
  title?: string
  bandNumber?: number
  accentColor?: string
  defaultOpen?: boolean
  children: ReactNode
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  // If no title, just render children (no accordion wrapper)
  if (!title) return <>{children}</>

  // Strip leading emoji / symbol from title for clean display
  const cleanTitle = title.replace(/^\S+\s+/, '')

  return (
    <div className="accordion-band">
      <button
        className="accordion-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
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
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          style={{ color: accentColor }}
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  )
}
