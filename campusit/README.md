# CampusCare — Smart Campus IT Support (frontend prototype)

React + Vite + Tailwind CSS + shadcn-style components (Radix UI) + Lucide + React Router. No backend: all data is in memory (`src/store.jsx`), seeded from `src/lib/data.js`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Full documentation

See [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md) for the complete project documentation: architecture, roles & RBAC, workflow & triage rules, SLA targets, Tier 0/1/2 features, RPA, AI Agent-Assist, PII/compliance, data model, design system, demo flow, limitations, and future work.

## Demo flow (short)

1. **Student**: Help Center → chat "I can't connect to campus Wi-Fi" → *Still not working* → fill form → ticket created in Tier 1 queue.
2. **Tier 1 Agent**: Agent Workspace → open ticket → *Claim* → *Confirm P#* (P1/P2 escalates to Tier 2). Or open CIT-2026-1042 → *Apply* the AI re-rating.
3. **Tier 1 Agent**: open CIT-2026-1039 → *Claim* → *Trigger password-reset bot* → *Approve & run* → *ACW summary (1-click)* → *Save* → *Resolve & close*.
4. **Tier 2 Agent**: sees only Tier 2 tickets → *Claim* → act → resolve. *Reveal* masked PII needs a typed reason.
5. **Student** → My Tickets → open resolved ticket → *Yes, close ticket* (or *No, reopen*).
6. **Admin**: read-only on tickets; Users & Roles; Security; RAID & AI Disclosure. Open `/#/security` as Student to see a logged denial.

## Roles

`s` student · `t` Tier 1 · `u` Tier 2 · `a` admin (see `NAV` and `Guard` in `App.jsx`).

## Notes

- Router is `HashRouter` (works on any static host).
- Colors are CSS variables in `index.css`; Tailwind maps them in `tailwind.config.js`. Blue = interaction/brand only; green/amber/red = status.
- Demo role is switched via the dropdown in the top bar (no real auth — prototype only).