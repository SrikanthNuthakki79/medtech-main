# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This is **MQL Nurture OS — Medical Device Sales Enablement**, an Emergent.sh-scaffolded demo prototype (see `.emergent/`). It is a **live-pitch tool**, not a production app: a frontend-only, mocked-data walkthrough shown to VP Sales / Sales Ops prospects at small medical device manufacturers, illustrating a fictional multi-agent AI system that converts inbound MQLs into booked demos. Product intent, scope, and backlog live in `memory/PRD.md` — check it before assuming what "should" exist.

The `backend/` directory is the untouched Emergent FastAPI+Mongo scaffold and is **not wired to the frontend** — nothing in `frontend/src` calls it (no `REACT_APP_BACKEND_URL`, no axios base URL). All UI data is hardcoded/mocked in the page components. Don't assume backend changes affect the app.

## Commands

### Frontend (`frontend/`)
```
yarn install
yarn start   # craco dev server
yarn build   # production build
yarn test    # craco test (CRA/Jest) — no test files currently exist under src/
```

### Backend (`backend/`) — scaffold only, not used by the UI
```
pip install -r requirements.txt
uvicorn server:app --reload
pytest
```
Requires a `backend/.env` with `MONGO_URL` and `DB_NAME` (read via `os.environ[...]`); the server will fail to start without it. `.env` is gitignored and not committed.

`pytest.ini` fixes `addopts = -n 2 --dist loadscope` (loadscope pins each test class/module to one xdist worker because generated suites share one backend and assume sequential shared state within a class/module). Do not change `addopts`. To run serially use `-n 0`, not `-p no:xdist` (that errors since `addopts` still injects `-n`/`--dist`).

## Architecture

**Routing**: `frontend/src/App.js` maps `frontend/src/nav/navConfig.js`'s `NAV_ITEMS` to routes. Each nav item's `path` is looked up in the `CUSTOM_PAGES` map in `App.js`; anything not in that map falls back to the generic `ComingSoon` page. To add a nav entry: add it to `navConfig.js`, and if it needs a real page, add the route to `CUSTOM_PAGES` in `App.js`.

**Layout shell**: `frontend/src/layout/AppLayout.jsx` renders the fixed 240px `Sidebar` + `Topbar`, and always mounts the demo-mode overlays `DemoBanner`, `BookingModal`, and `TourPill` alongside the routed page content.

**Design system is fixed** (per PRD, must not drift across pages): tokens are CSS custom properties defined in `frontend/src/index.css` (`--bg-deep #0F1923`, `--bg-card #111C27`, `--accent-teal #00C2A8`, `--accent-blue #0EA5E9`, etc.), fonts are Inter (UI) / JetBrains Mono (data). Components use shadcn/ui, configured in `frontend/components.json` (style "new-york", base color "neutral"). Path alias `@/*` resolves to `frontend/src/*` (configured in `craco.config.js` and `jsconfig.json`).

**Demo/tour subsystem** (`frontend/src/demo/`): this is how the app is actually driven during a live pitch, and isn't obvious from page code alone.
- `DemoContext.jsx` holds a step state machine (`tourActive`, `tourStep`) navigated via `TOUR_STEPS` in `tourConfig.js`; each step maps a step number to a route `path`. Advancing past the last step opens an external Cal.com booking link (`CAL_URL`) in a new tab instead of navigating.
- `TourPill.jsx` / `DemoBanner.jsx` / `BookingModal.jsx` are the UI chrome for this flow, always mounted in `AppLayout`.
- Because `TOUR_STEPS` hardcodes route paths, adding/removing/renaming a route in `navConfig.js`/`App.js` requires updating `tourConfig.js` to keep the tour in sync.

**`test_result.md`**: an Emergent-platform-specific log format for handoff between the "main" coding agent and a separate "testing" agent (YAML-in-comments describing task status/history). The header block between the `START/END - Testing Protocol` markers is protected — don't remove or restructure it.
