# MQL Nurture OS — Medical Device Sales Enablement (Demo Prototype)

## Original Problem Statement
Build a multi-page front-end demo prototype called "MQL Nurture OS — Medical Device Sales Enablement" representing a multi-agent AI system that converts medical device MQLs into booked demos, to be shown live to VP Sales and Sales Ops prospects at small medical device manufacturers.

## Architecture
- **Frontend only**: React (CRA + craco), Tailwind, shadcn/ui, lucide-react
- **No backend / no database** — mocked data (per user choice)
- **Fonts**: Inter (display/body), JetBrains Mono (data/labels)
- **Palette (fixed design system)**: deep navy `#0F1923`, card `#111C27`, elevated `#162333`, borders `#1E3048`, accents teal `#00C2A8` + electric blue `#0EA5E9`

## User Personas
- **VP Sales** at small medical device manufacturers evaluating AI sales enablement
- **Sales Ops** leaders benchmarking against industry conversion rates
- **Founder / GTM** running the live demo to prospects

## Core Requirements (Static)
- Fixed 240px dark left sidebar with 9 nav items
- Sticky top bar with "MQL Nurture OS" title
- Dashboard fully specced (KPIs, live feed, funnel, insight strip)
- Design system must remain fixed for future pages

## What's Been Implemented — Feb 2026
- ✅ Global layout: fixed sidebar (`/app/frontend/src/layout/Sidebar.jsx`) + top bar (`Topbar.jsx`)
- ✅ Routing across all 9 pages (`App.js` + `navConfig.js`)
- ✅ **Dashboard page** with:
  - Purpose banner ("2% → 21%" statement)
  - 4 KPI cards (MQLs 487, SQL 84, Demos 31, CAC $214)
  - Live Nurture Activity feed (5 mocked agent actions with pills + timestamps)
  - Conversion Funnel (6-step vertical with progress bars)
  - "Why This Exists" 3-column insight strip (InfluxMD/Blueprint sources)
- ✅ Coming Soon page for 8 other nav routes (per user "Only Dashboard now")
- ✅ Full design tokens in CSS (`index.css`) — palette, pill styles, cards, animations
- ✅ Micro-animations: staggered card entry, pulsing "Live" dot, animated progress fills
- ✅ Test IDs on all interactive elements + KPI values + feed rows

## Deferred (Backlog)
### P0 — For next iteration
- **Lead Intake & Scoring**: table view + ICP score column + intent chips
- **Nurture Sequence Builder**: visual flow builder (email/SMS/voice nodes)
- **Voice Follow-Up Agent**: call log + waveform + transcript modal
- **Email & SMS Automation**: message inspector + open/click stats
- **Conversion Pipeline**: kanban board with drag-and-drop cards
- **Agent Orchestration**: animated network diagram of agent handoffs
- **Growth Intel**: benchmark charts (recharts) — you vs. industry vs. top performers
- **Flagship: Conversion Velocity Engine**: hero animated flow, ROI calculator

### P1 — Polish
- Command palette (⌘K) with keyboard navigation
- Notification drawer
- Persist demo state / "reset demo" button for repeated live pitches

### P2 — Ship-to-prospect features (revenue)
- Embeddable "share this demo" link with prospect name auto-inserted
- Downloadable PDF benchmark report generated from Growth Intel

## Next Tasks
1. Build the 8 additional pages iteratively (start with **Conversion Pipeline** and **Flagship: Conversion Velocity Engine** — highest demo-impact)
2. Add subtle background grain / noise texture for premium feel
3. Add "prospect name injection" for personalized live demos
