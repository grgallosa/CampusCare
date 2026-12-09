# CampusCare — Smart Campus IT Support

[![CI](https://github.com/grgallosa/CampusCare/actions/workflows/ci.yml/badge.svg)](https://github.com/grgallosa/CampusCare/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A frontend prototype of a campus IT service desk. It demonstrates a three-tier support model — **Tier 0** self-service chat, **Tier 1** triage, and **Tier 2** specialist handling — with SLA countdowns, role-based access control, an audit log, and a simulated RPA password-reset bot.

> **Prototype only.** There is no backend and no persistence. All data is in memory and resets when you refresh the page. The role switcher is a demo control, not authentication.

**Live demo:** <https://campusit-a6ox.vercel.app>

---

## Features

- **Tier 0 self-help** — searchable knowledge base and a guided chat assistant that resolves common issues before a ticket is created.
- **Ticket lifecycle** — create, triage, claim, escalate, resolve, and close/reopen, with a live status stepper.
- **Impact × urgency triage** — automatic P1–P4 priority from requester answers, with agent confirmation and re-rating.
- **SLA tracking** — response and resolution targets with live countdowns and at-risk/breached states.
- **Agent workspace** — queue, ticket detail, activity log, internal notes, and an AI Agent-Assist panel (suggestions are always agent-reviewed).
- **Simulated RPA** — an agent-approved, seven-step password-reset bot with two failure branches that stop the run for human review.
- **RBAC + audit log** — four roles, an editable permission matrix, guarded routes, and a recorded reason for PII reveals.
- **Light and dark theme** — token-driven Tailwind theme with system-preference detection.

## Screenshots

<!-- Replace these with real screenshots after running the app. -->
| Student help center | Agent workspace |
|---|---|
| _Add `docs/screenshots/help-center.png`_ | _Add `docs/screenshots/agent-workspace.png`_ |

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 + CSS variables |
| UI primitives | Radix UI (Dialog, Dropdown Menu, Switch, Tabs) |
| Icons | lucide-react |
| Routing | react-router-dom 6 (`HashRouter`) |
| Testing | Vitest + Testing Library (jsdom) |
| Linting / formatting | ESLint 9 + Prettier 3 |

## Prerequisites

- **Node.js 18.18+** — Node 20 is recommended and used in CI (`.nvmrc`).
- **npm 9+** (ships with Node).

## Installation

```bash
git clone https://github.com/grgallosa/CampusCare.git
cd CampusCare
npm install
```

## Configuration

The prototype needs **no environment variables and no secrets**. If you add client-side configuration later:

1. Copy `.env.example` to `.env.local`.
2. Only variables prefixed with `VITE_` are exposed to the browser.

Never commit `.env` files — they are already ignored by `.gitignore`.

## Usage

```bash
npm run dev        # start the dev server at http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

Then open <http://localhost:5173> and switch roles with the **Demo role** dropdown in the top bar.

### Suggested demo flow

1. **Student** → Help Center → chat "I can't connect to campus Wi-Fi" → *Still not working* → submit the form. A Tier 1 ticket is created.
2. **Tier 1 Agent** → Agent Workspace → open the ticket → *Claim* → *Confirm P#* (P1/P2 escalates to Tier 2).
3. **Tier 1 Agent** → open ticket `CIT-2026-1039` → *Trigger password-reset bot* → *Approve & run* → *ACW summary* → *Resolve & close*.
4. **Tier 2 Agent** → sees only Tier 2 tickets → *Reveal* masked PII (requires a typed reason).
5. **Student** → My Tickets → open the resolved ticket → *Yes, close ticket*.
6. **Admin** → read-only tickets, Users & Roles, Security, Governance.

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite in development mode |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and apply safe fixes |
| `npm run format` | Format the codebase with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |

## Project structure

```text
CampusCare/
├── .github/workflows/ci.yml   # lint + test + build
├── docs/                      # extended project documentation
├── public/                    # static assets (logo, favicon)
├── src/
│   ├── components/            # shared UI and domain components
│   │   └── ui/                # button, card, dialog, input, tabs, switch
│   ├── lib/
│   │   ├── data.js            # rules, seed data, AI samples, PII helpers
│   │   ├── hooks.js           # useNow, useLocal, useTheme
│   │   └── utils.js           # class-name helper
│   ├── pages/                 # route screens
│   ├── test/setup.js          # Vitest setup (jest-dom, matchMedia)
│   ├── App.jsx                # layout + route guard
│   ├── store.jsx              # in-memory store and actions
│   └── main.jsx               # React root + HashRouter
├── index.html
├── package.json
├── vite.config.js
├── vitest.config.js
├── tailwind.config.js
└── eslint.config.js
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm install` fails on a fresh clone | Use Node 18.18+ and run `npm cache clean --force` before retrying. |
| Port 5173 is already in use | Run `npm run dev -- --port 5174`. |
| Blank page after deployment | The app uses `HashRouter`, so host it as a static SPA. Ensure the build output is `dist/`. |
| State disappears on refresh | Expected — this is an in-memory prototype with no backend. |
| Lint fails on Windows line endings | The repo normalises line endings to LF via `.gitattributes`; run `git add --renormalize .` once and recommit. |

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, branch naming, and commit conventions.

## License

Released under the [MIT License](LICENSE).

## Author

**Glen Gallosa** — [@grgallosa](https://github.com/grgallosa)

For questions or feedback, open an [issue](https://github.com/grgallosa/CampusCare/issues).
