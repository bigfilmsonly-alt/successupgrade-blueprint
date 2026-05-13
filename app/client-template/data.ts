// =============================================================================
// CLIENT BLUEPRINT TEMPLATE — DATA FILE
// =============================================================================
// This is the BLANK template version. Clone this file when starting a new
// client engagement. Fill in their answers during the Blueprint Session.
//
// USAGE:
//   1. Duplicate this file as `app/clients/[client-name]/data.ts`
//   2. Replace [CLIENT NAME] with their actual brand
//   3. Conduct the founder interview (5 sections × ~5 questions each)
//   4. Replace each [PLACEHOLDER] with their real answer
//   5. Deploy to [client-subdomain].successupgrade.ai/blueprint
// =============================================================================

import { Row } from '../blueprint/data'

export const CLIENT_BLUEPRINT_TITLE = '[CLIENT NAME] — BUSINESS BLUEPRINT 1.0'
export const CLIENT_BLUEPRINT_SUBTITLE = '[Their tagline or guiding principle]'

export const clientRows: Row[] = [
  // -- BAND 1: HIGH LEVEL FUNCTIONALITY -------------------------------------
  {
    bandTitle: '★ HIGH LEVEL FUNCTIONALITY',
    sections: [
      {
        id: 'phase-1',
        title: 'PHASE 1: FOUNDATION & LEVERAGE',
        color: 'violet',
        items: [
          'Clarify · Support · Accelerate',
          '',
          '[CURRENT STATE — what\'s already working?]',
          '✅ [Locked element 1]',
          '✅ [Locked element 2]',
          '[Phase 2 priority 1]',
          '[Phase 2 priority 2]',
        ],
      },
      {
        id: 'phase-2',
        title: 'PHASE 2: SCALE & OPTIMIZATION',
        color: 'violet',
        items: [
          'Systemize · Expand · Optimize',
          '',
          '[NEXT 90 DAYS — what activates next?]',
          '⚡ [Dormant asset to activate]',
          '⚡ [System to document]',
          '⚡ [Team to enable]',
          '⚡ [Metric to start tracking]',
        ],
      },
      {
        id: 'phase-3',
        title: 'PHASE 3: AUTONOMOUS OPERATIONS',
        color: 'violet',
        items: [
          'Multiply · Delegate · Compound',
          '',
          '[12-MONTH HORIZON — what does autonomy look like?]',
          '🎯 [Major delegation milestone]',
          '🎯 [Product/system that runs itself]',
          '🎯 [Founder role evolution]',
          '🎯 [Compounding asset]',
        ],
      },
    ],
  },

  // -- BAND 2: FOUR DEPARTMENT BLUEPRINTS ----------------------------------
  {
    bandTitle: '◆ THE FOUR DEPARTMENTS',
    sections: [
      {
        id: 'marketing',
        title: 'MARKETING',
        color: 'blue',
        items: [
          '— TARGET AUDIENCE —',
          '[Who is the ideal customer?]',
          '',
          '— BRAND VOICE —',
          '[Brand tagline]',
          '[Guiding principle]',
          '',
          '— CONTENT PILLARS —',
          '[Pillar 1] · [Pillar 2] · [Pillar 3]',
          '',
          '✅ LIVE LEAD SOURCES',
          '[Channel actively driving leads]',
          '',
          '⚡ DORMANT — ACTIVATE NEXT',
          '[Asset built but not driving]',
          '',
          '🎯 PRIMARY LEAD MAGNET',
          '[The strongest hook]',
          '',
          '— CHANNELS —',
          '[Active marketing channels]',
        ],
      },
      {
        id: 'sales',
        title: 'SALES & OFFERS',
        color: 'green',
        items: [
          '— OFFER #1 —',
          '[Name]',
          '[What it is]',
          '[Price / pricing model]',
          '',
          '— OFFER #2 —',
          '[Name]',
          '[What it is]',
          '[Price / pricing model]',
          '',
          '— OFFER #3 —',
          '[Name]',
          '[What it is]',
          '',
          '✅ WHAT WORKS NOW',
          '[Closing element that works]',
          '[Avg deal size]',
          '[Close cycle length]',
          '',
          '— PHASE 2 PRIORITIES —',
          '[Phase 2 priority 1]',
          '[Phase 2 priority 2]',
          '[Phase 2 priority 3]',
          '',
          '— PIPELINE STAGES —',
          '1. [Stage 1]',
          '2. [Stage 2]',
          '3. [Stage 3]',
          '4. [Stage 4]',
          '5. [Stage 5]',
        ],
      },
      {
        id: 'delivery',
        title: 'DELIVERY & TEAM',
        color: 'orange',
        items: [
          '— TEAM —',
          '[Founder name] (role)',
          '[Team member 2] (role)',
          '[Team member 3] (role)',
          '',
          '— #1 PHASE 2 PRIORITY —',
          '[Top Phase 2 focus area]',
          '',
          '✅ WHAT WORKS NOW',
          '[Working delivery element]',
          '',
          '— PHASE 2 PRIORITIES —',
          '[Phase 2 priority 1]',
          '[Phase 2 priority 2]',
          '',
          '⚡ PHASE 2 — UNLOCK CAPACITY',
          '[Capacity unlock 1]',
          '[Capacity unlock 2]',
          '',
          '— BUILD STACK —',
          '[Tools used for delivery]',
          '',
          '— TARGET DELIVERY TIMELINE —',
          'Current: [X weeks/months]',
          'Goal: [Y weeks/months]',
        ],
      },
      {
        id: 'financial',
        title: 'FINANCIAL / ADMIN',
        color: 'red',
        items: [
          '— CURRENT MONTHLY REVENUE —',
          '[Realistic range]',
          '',
          '— BIGGEST REVENUE STREAM —',
          '[Lead stream]',
          '',
          '— REVENUE STREAMS —',
          '[Stream 1]',
          '[Stream 2]',
          '[Stream 3]',
          '',
          '— PAYMENTS —',
          '[Payment systems used]',
          '',
          '— PHASE 2 PRIORITIES —',
          '[Phase 2 priority 1]',
          '[Phase 2 priority 2]',
          '[Phase 2 priority 3]',
          '',
          '⚡ PHASE 2 — BUILD VISIBILITY',
          '1. [Action 1]',
          '2. [Action 2]',
          '3. [Action 3]',
          '',
          '— LEGAL ENTITIES —',
          '[LLC / Corp structure]',
        ],
      },
    ],
  },

  // -- BAND 3: TECH STACK ---------------------------------------------------
  {
    bandTitle: '⚙ THE TECH STACK — "The Engine"',
    sections: [
      {
        id: 'tech-stack',
        title: 'TECH STACK',
        color: 'grey',
        span: 4,
        items: [
          '— BUILD —',
          '[Tools the business builds with]',
          '',
          '— CONTENT —',
          '[Tools for content production]',
          '',
          '— COMMS —',
          '[Tools for communication]',
          '',
          '— DISTRIBUTION —',
          '[Where the business shows up]',
          '',
          '— OPS —',
          '[Operational backbone tools]',
        ],
      },
    ],
  },

  // -- BAND 4: ASSETS + GUARDRAILS -----------------------------------------
  {
    bandTitle: '📚 ASSETS & GUARDRAILS',
    sections: [
      {
        id: 'asset-library',
        title: 'THE ASSET LIBRARY',
        color: 'yellow',
        span: 2,
        items: [
          '— DOCUMENTS —',
          '[Existing playbooks, plans, PDFs]',
          '',
          '— TEMPLATES —',
          '[Reusable templates, snapshots, flows]',
        ],
      },
      {
        id: 'guardrails',
        title: 'GLOBAL GUARDRAILS',
        color: 'red',
        span: 2,
        items: [
          '🔒 PASSWORDS NEVER LEAVE THE PASSWORD MANAGER',
          '',
          '[Business-specific rules of the road]',
          '[Response time policy]',
          '[Client work policies]',
          '[Compliance considerations if any]',
        ],
      },
    ],
  },

  // -- BAND 5: KPI METRICS -------------------------------------------------
  {
    bandTitle: '📊 KPI METRICS DASHBOARD',
    sections: [
      {
        id: 'kpi-top',
        title: 'KPI: TOP OF FUNNEL',
        color: 'blue',
        items: [
          '[STATUS: PHASE 2 ROLLOUT / ✅ TRACKED]',
          '',
          '— METRICS —',
          '[Lead source metric 1]',
          '[Lead source metric 2]',
          '[Awareness metric]',
          '',
          '— OWNER —',
          '[Who owns this dashboard]',
        ],
      },
      {
        id: 'kpi-mid',
        title: 'KPI: MID FUNNEL',
        color: 'green',
        items: [
          '[STATUS: PHASE 2 ROLLOUT / ✅ TRACKED]',
          '',
          '— METRICS —',
          '[Calls booked / show rate]',
          '[Conversion to proposal]',
          '',
          '— OWNER —',
          '[Who owns this dashboard]',
        ],
      },
      {
        id: 'kpi-bottom',
        title: 'KPI: BOTTOM FUNNEL',
        color: 'orange',
        items: [
          '[STATUS: PHASE 2 ROLLOUT / ✅ TRACKED]',
          '',
          '— METRICS —',
          '[Close rate]',
          '[MRR / project margin]',
          '',
          '— OWNER —',
          '[Who owns this dashboard]',
        ],
      },
      {
        id: 'kpi-delivery',
        title: 'KPI: DELIVERY',
        color: 'red',
        items: [
          '[STATUS: PHASE 2 ROLLOUT / ✅ TRACKED]',
          '',
          '— METRICS —',
          '[On-time rate]',
          '[Client satisfaction]',
          '[Retention / upsell]',
          '',
          '— OWNER —',
          '[Who owns this dashboard]',
        ],
      },
    ],
  },

  // -- BAND 6: FUNNELS -----------------------------------------------------
  {
    bandTitle: '🌊 THE FUNNELS',
    sections: [
      {
        id: 'funnel-lead',
        title: 'LEAD FLOW FUNNEL',
        color: 'blue',
        span: 2,
        items: [
          '[Lead source] → [Step 2] → [Step 3] → [Step 4] → [Conversion]',
          '',
          '— STATUS —',
          '[Live / dormant / planned]',
        ],
      },
      {
        id: 'funnel-sales',
        title: 'SALES FUNNEL',
        color: 'green',
        span: 2,
        items: [
          '[Call] → [Proposal] → [Payment] → [Onboarding]',
          '',
          '— TARGET CYCLE —',
          '[Target close cycle]',
        ],
      },
      {
        id: 'funnel-vsl',
        title: 'HIGH-TICKET / APPLICATION FUNNEL',
        color: 'orange',
        span: 2,
        items: [
          '[Awareness] → [Opt-in] → [VSL] → [Application] → [Call]',
          '',
          '— STATUS —',
          '[Live / planned]',
        ],
      },
      {
        id: 'funnel-social',
        title: 'CONTENT / GROWTH SYSTEM',
        color: 'violet',
        span: 2,
        items: [
          '[Topic] → [Record] → [Edit] → [Post] → [Engage]',
          '',
          '— CADENCE —',
          '[Current vs goal posting rhythm]',
        ],
      },
    ],
  },

  // -- BAND 7: COMMUNITY ---------------------------------------------------
  {
    bandTitle: '👥 COMMUNITY',
    sections: [
      {
        id: 'community',
        title: 'COMMUNITY',
        color: 'yellow',
        span: 4,
        items: [
          '[Community strategy — Skool, Discord, email list, etc.]',
          '',
          '— MOAT —',
          '[What makes this community defensible?]',
        ],
      },
    ],
  },
]
