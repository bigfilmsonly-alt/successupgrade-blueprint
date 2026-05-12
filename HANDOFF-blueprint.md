# SUCCESSUPGRADE.AI BLUEPRINT — CONTEXT HANDOFF FOR NEXT CLAUDE

**Date of handoff:** May 12, 2026
**Project owner:** Jotham Hall (founder, SuccessUpgrade.ai)
**Project status:** v1 complete locally. Three views built. Ready for design elevation on client-template + canvas overlap fix.

---

## READ THIS FIRST — WHO YOU'RE TALKING TO

Jotham is a Miami-based serial entrepreneur and AI systems architect. 15+ years producing reality TV (Big Films Only), now running SuccessUpgrade.ai as his AI agency. He operates as an **orchestrator** — directs AI agents and team members rather than coding himself. Core stack: v0.dev, Cursor, Claude Code, Next.js, Supabase, Vercel, GoHighLevel.

Team: Jackson (content/editing), Mike (sales), Calvin (technical build partner), Lee (intern/infrastructure).

He's a Kolbe 6-8-9-5 "Systems-Driven Initiator." He moves fast, asks sharp questions, calls out vagueness, and prefers options/buttons over open-ended prompts. He doesn't write code himself but understands architecture deeply. His tagline: *"Your Next Level is Not Luck. It is a System."*

**Talk to him like a producer talks to a director.** Direct, specific, action-oriented. No fluff. Push back when he's wrong. Surface the most important question, not all the questions.

---

## WHAT WE BUILT IN THE LAST CHAT

A Next.js 15 + tldraw application called the **SuccessUpgrade.ai Business Blueprint** — a visual, interactive operating-system map for an entire business. Three views, one codebase:

| Route | Purpose | Status |
|-------|---------|--------|
| `/` | Polished landing — public-facing eventually | ✅ Built, basic polish done |
| `/blueprint` | Interactive tldraw canvas (zoom/pan/edit) | ⚠️ Built but has overlap bug |
| `/client-template` | Blank template for cloning per new client | ⚠️ Built but design needs elevation |

### The big idea
This is both Jotham's own internal operating doc AND a productized service offering. The pitch: conduct a 90-minute founder interview with any local service business, render their answers as a live interactive blueprint deployed to their subdomain, identify their system gaps, then upsell them on building the fixes. Three tiers planned: $2,500 (Blueprint only), $12,500 (Blueprint + 3 builds), $35K+ (Blueprint + AI Army OS deployment).

### Inspiration source
He saw an Instagram Reel of a guy with a similar visual business map and wanted to do this for himself first, then sell it to clients. The Reel guy is selling static FigJam files. Jotham's version is code-based and interactive — that's the moat.

---

## THE FOUNDER INTERVIEW (ALREADY COMPLETED)

We ran a 5-section founder interview to fill the blueprint with real data. Summary:

**Offers (4):**
1. **The Blueprint** — diagnostic + strategic foundation (the discovery weapon)
2. **Website Wave** — niche-targeted website + GHL build for local service businesses
3. **Lumi App (customized)** — full-stack vertical web app (bookings, e-commerce, rewards, AI, memberships, gift cards, referrals). Medspa is the proven template. Live demo: lumi-web-two.vercel.app
4. **Video Production** — Big Films Only DNA, storytelling and brand films

**Sub-brand:** MedSpa Media (medspa vertical)

**Best-fit client:** Local service businesses (medspas, restaurants, fitness, home services)

**Marketing — what's actually working:**
- ✅ Meta ads (paid)
- ✅ Cold email from scraped data
- ✅ Cold calls
- ✅ Organic content (a few times/week, not daily)
- ⚡ Dormant assets: mygrowthreport.com (built, not driving), ManyChat IG DM keyword flow (built, idle)
- 🎯 Primary lead magnet going forward: Lumi demo + Blueprint demo combined

**Sales — what's working vs broken:**
- ✅ Mike runs discovery, Jotham closes
- ✅ Avg deal size $5K–$15K
- ✅ Close cycle 1–3 days (elite)
- ✅ Stripe payment links work
- 🔴 No CRM intake (leads live in his head)
- 🔴 No standard proposal template
- 🔴 No signed SOW before delivery starts

**Delivery — the biggest constraint:**
- 🔴 **#1 BOTTLENECK: All technical builds run through Jotham's Cursor.** Single point of production. Sales can outrun build.
- 🔴 No documented SOPs (in progress)
- 🔴 Calvin and Lee can't run a Cursor build solo yet
- 🔴 No formal handoff process (just a launch call → losing referrals)
- Current delivery: 1–2 months. Goal: 2–3 weeks.

**Financials — flying without instruments:**
- $5K–$15K/mo revenue (SuccessUpgrade.ai specifically)
- Biggest stream: Agency / Website Wave builds
- 🔴 Doesn't track monthly expenses
- 🔴 Doesn't know true profit margin
- 🔴 No KPIs tracked consistently
- 🔴 Finances not fully separated (LLCs in progress: SAAS Agency LLC, Big Films Only LLC)

**Ventures Jotham has equity in:** BookTalent (60%), Peaceful Healing Rx, Park app, Enagic distribution ID 11000053416

**Guardrail he requested:** Passwords never leave the password manager. No passwords in Google Docs, Slack, email, or AI chats. He has a password doc in Google Drive that needs migrating to 1Password/Bitwarden.

---

## CURRENT PROJECT STRUCTURE

```
blueprint/
├── README.md                              # User-facing readme
├── HANDOFF.md                             # ← YOU ARE READING THIS
├── package.json                           # Next.js 15 + tldraw 3.10 + React 19
├── tsconfig.json
├── next.config.js
├── setup.sh                               # First-run install helper
└── app/
    ├── layout.tsx                         # Root layout (don't touch)
    ├── page.tsx                           # Polished landing version (the `/` route)
    ├── blueprint/
    │   ├── page.tsx                       # /blueprint route handler
    │   ├── BlueprintCanvas.tsx            # tldraw renderer with auto-layout
    │   └── data.ts                        # ⭐ ALL business content in rows[]
    └── client-template/
        ├── page.tsx                       # /client-template route
        └── data.ts                        # Blank template version of rows[]
```

### Key file: `app/blueprint/data.ts`
This is the source of truth for blueprint content. Exports a `rows[]` array. Each row has an optional `bandTitle` and a `sections[]` array. Each section has: `id`, `title`, `color`, `items[]`, optional `span: 1 | 2 | 4`.

The same Row/Section types are reused by `app/client-template/data.ts` (which imports from `../blueprint/data`).

---

## TWO ACTIVE TASKS FOR THE NEXT CHAT

### Task 1 (HIGH PRIORITY): Elevate the client-template design

Current state: functional but visually basic. Looks like a dashboard, not a premium deliverable.

**Target aesthetic: Stripe / Notion — clean, confident, restrained, business-class.**

What this means in practice:
- Generous whitespace, not crammed
- Refined typography (consider Tiempos, GT America, Söhne, Aeonik, or similar — NOT Inter, Roboto, system fonts)
- Subtle gradients, soft shadows, refined corners (not the current sharp 4px radius)
- Color used sparingly as accent, not as section borders
- A real hero section before the band content begins
- Typography hierarchy that breathes — display weight for section titles, refined body for content
- Possibly a subtle interactive element (animated reveal on scroll, hover states)
- The `[PLACEHOLDER]` text styling should feel like a designed feature, not raw text

The goal: a $25K prospect lands on this page and immediately believes the deliverable is worth $25K. Right now it doesn't quite earn that.

Implementation file: `app/client-template/page.tsx`. The data structure in `app/client-template/data.ts` is fine — just upgrade the rendering. May want to extract shared components instead of inline styles (currently everything is inline-styled for portability — that constraint can be relaxed).

### Task 2 (MEDIUM PRIORITY): Fix tldraw canvas overlap

When Jotham opens `/blueprint`, some text/sections overlap. The auto-layout in `BlueprintCanvas.tsx` calculates section heights based on a `LINE_HEIGHT = 22` constant times `items.length`, but tldraw's actual rendered text is wider/taller because of text wrapping in narrow columns.

Likely fix: switch to letting tldraw auto-size text shapes (`autoSize: true`) and then read back the actual heights to size the frame rectangles accordingly. Or: use larger row gutters and section padding to compensate.

Implementation file: `app/blueprint/BlueprintCanvas.tsx`.

---

## WHAT NOT TO REBUILD

Jotham's been working on this for hours. **Don't restart from scratch.** Don't redo the interview. Don't change the data structure. Don't suggest switching from tldraw to something else. Don't recommend Figma. Don't suggest a new framework.

The architecture is good. The content is real and locked. The problems are scoped: design polish on `/client-template`, layout bug on `/blueprint`.

---

## HOUSEKEEPING THE NEXT CHAT SHOULD DO

1. **Verify the GitHub repo is pushed and accessible.** If Jotham hasn't pushed yet, walk him through it (he'll be doing this around the same time as starting your chat).
2. **Verify the dev server runs.** `cd blueprint && npm run dev` then open `http://localhost:3000`. If port 3000 is taken, Cursor will auto-use 3001, 3002, etc. — that's fine.
3. **Don't ask him to re-upload code.** He'll either share the GitHub URL or you can ask him to paste specific files if needed.

---

## QUEUED FOR LATER (DO NOT WORK ON YET)

These came up but aren't priorities yet:

- **IG Reel script + caption + ManyChat flow** to sell the Blueprint service. His draft script: *"Hey, we just mapped out our business, found flaws and places where we are bleeding money, this is helping us plug those holes."* Strong hook. Save for after design polish ships.
- **Deploy to Vercel** at `successupgrade.ai/blueprint` (public, polished, with red flags hidden) and a private version at a subdomain. Don't deploy until the client-template design is elevated — the URL is the marketing.
- **Migrate his password doc from Google Drive to 1Password/Bitwarden.** Important but not blocking. Mark it as a Phase 2 move on his Blueprint.
- **The "two versions" play:** Eventually he'll want a public version with red flags hidden (green checks only) and a private version with the honest diagnostic. Hold this until after the design pivot.

---

## TONE & WORKING STYLE NOTES

- Use `ask_user_input_v0` for any time you need a quick decision. He prefers buttons to typing.
- Don't over-explain. If you're about to write a 5-paragraph preamble, write 5 sentences instead.
- When you make changes to files, BE EXPLICIT that the files are on YOUR sandbox and he needs to update his local copy. Don't say "refresh localhost" expecting him to magically have your changes. Either zip the files for him to drop in, or paste the file content directly.
- He values truthfulness about your limitations. If you can't do something (open a Drive URL, watch a video, run his code), say so immediately — don't pretend.
- He has memory enabled. You'll have his ventures, team, and brand context already loaded.

---

## ONE LAST THING

This project is more than a side build. Jotham was watching an Instagram Reel earlier today thinking *"I want to do that."* Eight hours later he has a real, deployable, productized service offering. Treat the next phase with the same energy. Ship something he can be proud of.

— Previous Claude (signing off)
