import { rows, Section } from '../blueprint/data'

export type FixItem = {
  id: string
  sectionId: string
  label: string
}

export type SectionFixGroup = {
  sectionId: string
  sectionTitle: string
  items: FixItem[]
}

const GAP_KEYWORDS = ['GAP', 'GAPS', 'BOTTLENECK', 'FIX', 'MISSING']
const GAP_BLOCK_TRIGGERS = ['GAP', 'GAPS', 'FIX', 'MISSING']
const EXIT_PREFIXES = ['\u2705', '\u26A1', '\uD83C\uDFAF', '\uD83D\uDD12']
const RED_MARKER = '\uD83D\uDD34'

function isLabel(s: string): boolean {
  return s.startsWith('\u2014') && s.endsWith('\u2014')
}

function extractFromSection(section: Section): FixItem[] {
  const fixes: FixItem[] = []
  let idx = 0
  let inGapBlock = false
  let buffer: string[] = []

  function flush() {
    if (buffer.length) {
      fixes.push({
        id: `${section.id}--${idx++}`,
        sectionId: section.id,
        label: buffer.join(' '),
      })
      buffer = []
    }
  }

  for (const raw of section.items) {
    const t = raw.trim()

    if (t === '') { flush(); inGapBlock = false; continue }

    if (isLabel(t)) {
      flush()
      const upper = t.toUpperCase()
      inGapBlock = GAP_KEYWORDS.some(k => upper.includes(k))
      continue
    }

    if (EXIT_PREFIXES.some(p => t.startsWith(p))) {
      flush(); inGapBlock = false; continue
    }

    if (t.includes(RED_MARKER)) {
      flush()
      const cleaned = t.replaceAll(RED_MARKER, '').trim()
      fixes.push({
        id: `${section.id}--${idx++}`,
        sectionId: section.id,
        label: cleaned,
      })
      const upper = t.toUpperCase()
      inGapBlock = GAP_BLOCK_TRIGGERS.some(k => upper.includes(k))
      continue
    }

    if (inGapBlock) {
      if (buffer.length && /^[a-z($]/.test(t)) {
        buffer.push(t)
      } else {
        flush()
        buffer.push(t)
      }
    }
  }

  flush()
  return fixes
}

export function getAllFixItems(): SectionFixGroup[] {
  const result: SectionFixGroup[] = []
  for (const row of rows) {
    for (const section of row.sections) {
      const items = extractFromSection(section)
      if (items.length > 0) {
        result.push({ sectionId: section.id, sectionTitle: section.title, items })
      }
    }
  }
  return result
}

export function getAllFixItemsFlat(): FixItem[] {
  return getAllFixItems().flatMap(g => g.items)
}

export function getFixItemsByBand(): Map<number, SectionFixGroup[]> {
  const map = new Map<number, SectionFixGroup[]>()
  rows.forEach((row, bandIndex) => {
    const groups: SectionFixGroup[] = []
    for (const section of row.sections) {
      const items = extractFromSection(section)
      if (items.length > 0) {
        groups.push({ sectionId: section.id, sectionTitle: section.title, items })
      }
    }
    if (groups.length > 0) map.set(bandIndex, groups)
  })
  return map
}
