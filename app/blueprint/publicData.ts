// =============================================================================
// PUBLIC FILTER — strips red flags, reframes gap text as Phase 2 priorities
// =============================================================================
// The internal version reads `rows` directly (honest, with 🔴 gaps).
// The public version reads `publicRows` (cleaned, reframed for clients).
// Edit data.ts once — both versions stay in sync.
// =============================================================================

import { rows, Row, Section } from './data'

// Lines starting with these markers get removed from public version
const PUBLIC_STRIP_PREFIXES = ['🔴', '⚠️']

// Labels (between em dashes) containing these words get the whole block dropped
const PUBLIC_STRIP_LABEL_KEYWORDS = ['GAP', 'GAPS', 'BOTTLENECK', 'FIX', 'MISSING', 'CAUTION']

// Sentinel — lines mapped to REMOVE are silently dropped
const REMOVE = '__REMOVE__'

// Exact-match reframing: gap confessions → Phase 2 priorities
const REFRAME_MAP: Record<string, string> = {
  // Sales gaps
  'No CRM intake (leads live in head)': 'Phase 2: Centralize lead intake in GoHighLevel CRM',
  'No standard proposal template': 'Phase 2: Standardize proposal template across all offers',
  'No signed SOW before delivery': 'Phase 2: E-signed SOW required before kickoff (DocuSign)',

  // Delivery bottleneck (3 lines → 1)
  'All technical builds run through': 'Phase 2: Distribute build capacity across trained team (Calvin, Lee) to scale beyond founder-led production',
  "Jotham's Cursor. Single point of": REMOVE,
  'production. Sales can outrun build.': REMOVE,

  // Delivery gaps
  'No documented SOPs (in progress)': 'Phase 2: Document SOPs across all offers',
  'No build-team enablement': 'Phase 2: Build-team enablement via Cursor prompt templates',
  'No formal handoff process': 'Phase 2: Formalize handoff with Loom + training docs',
  '1–2 month delivery too long for': 'Phase 2: Compress delivery to 2-3 weeks via AI Army OS',
  '$5K–$15K deals (scope creep risk)': REMOVE,

  // Financial gaps
  "Don't track monthly expenses": 'Phase 2: Activate QuickBooks expense tracking',
  "Don't know true profit margin": 'Phase 2: Project margin dashboard per build',
  'No KPIs tracked consistently': 'Phase 2: Weekly KPI review cadence (Friday 30 min)',
  'Finances not fully separated': 'Phase 2: Complete entity separation (SAAS Agency LLC, Big Films Only LLC)',
  '(LLCs in progress)': REMOVE,
  'Right now nothing is measured.': 'Phase 2 brings full measurement.',

  // KPI delivery timeline
  'Current: 1–2 months 🔴': 'Current: 1-2 months · Phase 2 target: 2-3 weeks',
  'Current: 1–2 months': 'Current: 1-2 months · Phase 2 target: 2-3 weeks',

  // Funnels
  'Few times/week (inconsistent)': 'Phase 2: Daily rhythm — Jackson edits, Jotham records weekly',

  // SOW sign step items (under the reframed label)
  'Add: e-signed SOW before': 'Phase 2: E-signed SOW step (DocuSign / HelloSign)',
  'kickoff (DocuSign or HelloSign)': REMOVE,

  // Asset library
  'Notion SOP library (in progress)': 'Phase 2: Notion SOP library',
  'Cursor prompt templates (to build)': 'Phase 2: Cursor prompt templates',

  // Sales — remove names, pricing, deal metrics
  'Mike runs discovery, Jotham closes': 'Founder-led closing on every deal',
  'Avg deal size: $5K – $15K': 'Rapid proposal turnaround',
  'Close cycle: 1–3 days (elite speed)': REMOVE,
  'Stripe payment links work': 'Frictionless Stripe payment links',

  // Sales — pipeline stages (remove names)
  '1. Lead captured in GHL': '1. Lead captured in CRM',
  '2. Discovery call (Mike)': '2. Discovery call',
  '3. Lumi + Blueprint demo (Jotham)': '3. Lumi + Blueprint demo',
  '4. Standard proposal sent': '4. Proposal sent',
  '5. SOW signed + Stripe paid': '5. SOW signed + payment',

  // Delivery — team (remove individual names)
  'Jotham (founder / orchestrator)': 'Founder-led team',
  'Jackson (content / editing)': 'Production + content specialists',
  'Mike (sales / discovery)': 'Technical build partners',
  'Calvin (technical build partner)': 'AI agent infrastructure',
  'Lee (intern / infrastructure)': REMOVE,

  // Financial — remove revenue specifics and equity details
  'SuccessUpgrade.ai: $5K – $15K/mo': REMOVE,
  'Agency / Website Wave builds': REMOVE,
  'Enagic distribution (ID 11000053416)': 'Distribution partnerships',
  'Equity: BookTalent 60%': 'Equity ventures portfolio',
  'Equity: Peaceful Healing Rx': REMOVE,
  'Equity: Park app': REMOVE,

  // Phase 1 — remove revenue amount
  '✅ $5K – $15K/mo revenue': '✅ Revenue engine active',

  // KPI MID — remove names and specific close cycle
  'Close cycle: 1–3 days ✅': 'Rapid deal turnaround ✅',
  'Mike intake, Jotham closes': 'Sales team',
}

// 🔴-prefixed lines to reframe instead of strip
const RED_FLAG_REFRAME: Record<string, string> = {
  '🔴 SYSTEM GAPS — FIX FIRST': '— PHASE 2 PRIORITIES —',
  '🔴 #1 BOTTLENECK': '— PHASE 2 PRIORITY —',
  '🔴 SYSTEM GAPS': '— PHASE 2 PRIORITIES —',
  '🔴 SYSTEM GAPS — FIX BEFORE SCALING': '— PHASE 2 PRIORITIES —',
  '🔴 STATUS: NOT TRACKED YET': 'STATUS: PHASE 2 ROLLOUT',
  '🔴 No CRM, no SOP, no KPIs (FIX NOW)': 'Phase 2: CRM + SOP + KPI rollout',
}

// Label headers to reframe
const LABEL_REFRAME: Record<string, string> = {
  '— TO BUILD —': '— PHASE 2 ROLLOUT —',
  '— SOW SIGN STEP MISSING —': '— PHASE 2: E-SIGNED SOW —',
  '— PIPELINE STAGES (TARGET) —': '— PIPELINE STAGES —',
  '— CURRENT MONTHLY REVENUE —': REMOVE,
  '— BIGGEST REVENUE STREAM —': REMOVE,
}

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

function cleanItems(items: string[]): string[] {
  const result: string[] = []
  let skippingBlock = false

  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    const trimmed = item.trim()

    // 1. Check exact reframe map (highest priority)
    if (REFRAME_MAP[trimmed] !== undefined) {
      if (REFRAME_MAP[trimmed] !== REMOVE) {
        result.push(REFRAME_MAP[trimmed])
        skippingBlock = false
      }
      continue
    }

    // 2. Check 🔴-prefixed reframe map
    if (RED_FLAG_REFRAME[trimmed] !== undefined) {
      result.push(RED_FLAG_REFRAME[trimmed])
      skippingBlock = false
      continue
    }

    // 3. Handle labels (em-dash delimited)
    if (isLabel(item)) {
      if (LABEL_REFRAME[trimmed] !== undefined) {
        if (LABEL_REFRAME[trimmed] === REMOVE) {
          skippingBlock = true
        } else {
          result.push(LABEL_REFRAME[trimmed])
          skippingBlock = false
        }
      } else {
        skippingBlock = labelHasStripWord(item)
        if (!skippingBlock) result.push(item)
      }
      continue
    }

    // 4. Inside a strip block — drop until blank line
    if (skippingBlock) {
      if (trimmed === '') skippingBlock = false
      continue
    }

    // 5. Strip remaining 🔴/⚠️ lines not in reframe maps
    if (shouldStripLine(item)) continue

    // 6. Remove any surviving 🔴 emoji from middle/end of lines
    result.push(item.includes('🔴') ? item.replace(/🔴\s*/g, '').trimEnd() : item)
  }

  while (result.length && result[0].trim() === '') result.shift()
  while (result.length && result[result.length - 1].trim() === '') result.pop()

  return result
}

function cleanSection(section: Section): Section {
  return { ...section, items: cleanItems(section.items) }
}

export const publicRows: Row[] = rows.map(row => ({
  ...row,
  sections: row.sections.map(cleanSection),
}))
