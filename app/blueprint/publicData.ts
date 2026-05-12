// =============================================================================
// PUBLIC FILTER — strips red flags and gap-labels for the public sales version
// =============================================================================
// The internal version reads `rows` directly (honest, with 🔴 gaps).
// The public version reads `publicRows` (cleaned, wins-only).
// Edit data.ts once — both versions stay in sync.
// =============================================================================

import { rows, Row, Section } from './data'

// Lines starting with these markers get removed from public version
const PUBLIC_STRIP_PREFIXES = ['🔴', '⚠️']

// Labels (between em dashes) containing these words get the whole "GAP" block dropped
const PUBLIC_STRIP_LABEL_KEYWORDS = ['GAP', 'GAPS', 'BOTTLENECK', 'FIX', 'MISSING', 'CAUTION']

function isLabel(s: string): boolean {
  return s.startsWith('—') && s.endsWith('—')
}

function labelHasStripWord(label: string): boolean {
  const upper = label.toUpperCase()
  return PUBLIC_STRIP_LABEL_KEYWORDS.some(word => upper.includes(word))
}

function shouldStripLine(s: string): boolean {
  const trimmed = s.trim()
  return PUBLIC_STRIP_PREFIXES.some(p => trimmed.startsWith(p))
}

// Clean a section's items: drop red lines + drop entire "GAP" labeled blocks
function cleanItems(items: string[]): string[] {
  const result: string[] = []
  let skippingBlock = false

  for (let i = 0; i < items.length; i++) {
    const item = items[i]

    // Hit a new label — decide if we're entering a "strip" block
    if (isLabel(item)) {
      skippingBlock = labelHasStripWord(item)
      if (!skippingBlock) result.push(item)
      continue
    }

    // Inside a strip block — drop everything until next label or blank gap
    if (skippingBlock) {
      // Blank line ends the block too
      if (item.trim() === '') {
        skippingBlock = false
      }
      continue
    }

    // Drop individual red-flag lines anywhere
    if (shouldStripLine(item)) continue

    result.push(item)
  }

  // Trim leading/trailing blank lines for tidiness
  while (result.length && result[0].trim() === '') result.shift()
  while (result.length && result[result.length - 1].trim() === '') result.pop()

  return result
}

function cleanSection(section: Section): Section {
  return { ...section, items: cleanItems(section.items) }
}

// Final exported public rows — same shape as `rows`, just sanitized
export const publicRows: Row[] = rows.map(row => ({
  ...row,
  sections: row.sections.map(cleanSection),
}))