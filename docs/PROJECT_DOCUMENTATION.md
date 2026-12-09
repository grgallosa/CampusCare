# CampusCare — Project Documentation

> Smart Campus IT Support (frontend prototype). React + Vite + Tailwind CSS + shadcn-style components (Radix UI) + Lucide + React Router. No backend: all state is in memory, seeded from `src/lib/data.js`.

---

## 1. Overview

CampusCare is a prototype IT service-desk for a campus. It demonstrates a tiered support model:

- **Tier 0** — self-service AI chat that deflects common issues before a ticket is raised.
- **Tier 1** — first-line agents triage and resolve routine tickets.
- **Tier 2** — specialists handle complex / high-impact tickets, including PII reveal and RPA approvals.

The prototype is a single-page React app (HashRouter) with no backend and no persistence: refreshing the page resets all state to the seeded data.

## 2. Tech stack

| Layer | Technology |
|---|---|
| Framework | React 18.3 |
| Build tool | Vite 5.4 |
| Styling | Tailwind CSS 3.4 + CSS variables (light/dark) |
| UI primitives | Radix UI (Dialog, DropdownMenu, Switch, Tabs) + shadcn-style wrappers |
| Icons | lucide-react |
| Routing | react-router-dom 6 (HashRouter) |
| Utilities | clsx, tailwind-merge, class-variance-authority |
| Testing | Vitest + Testing Library (jsdom) |

## 3. Project structure

```
CampusCare/
├── index.html                 # entry HTML, font + title
├── package.json               # scripts: dev / build / lint / test
├── vite.config.js             # @ alias → src
├── vitest.config.js           # jsdom test environment
├── tailwind.config.js         # design tokens mapped from CSS vars
├── jsconfig.json              # path alias for IDE
├── .github/workflows/ci.yml   # lint + test + build
├── public/                    # static assets served at root
│   ├── logo.png               # CampusCare logo (sidebar + favicon)
│   └── favicon.png
├── src/
│   ├── main.jsx               # React root, StrictMode, HashRouter, AppProvider
│   ├── App.jsx                # layout, RBAC route guard (Guard)
│   ├── store.jsx              # single in-memory store + all mutations
│   ├── index.css              # design tokens (light + .dark) and table styles
│   ├── lib/
│   │   ├── data.js            # rules, constants, seed data, AI samples, PII
│   │   ├── hooks.js           # useNow, useLocal, useTheme
│   │   └── utils.js           # cn()
│   ├── components/
│   │   ├── ui/                # button, input, card, tabs, switch, dialog
│   │   ├── Sidebar.jsx        # role-based nav
│   │   ├── Topbar.jsx         # search, theme, notifications, role switcher
│   │   ├── Badges.jsx         # Chip, PriorityBadge, StatusBadge, AiBadge
│   │   ├── Sla.jsx            # live SLA countdown + bar + health
│   │   ├── Metrics.jsx        # compact stat strip (used by Sla Monitor)
│   │   ├── Lifecycle.jsx      # status stepper
│   │   ├── ChatAssistant.jsx  # Tier 0 chatbot
│   │   ├── TicketForm.jsx     # ticket creation form (inside chat)
│   │   ├── AiPanel.jsx        # Agent-Assist panel
│   │   ├── TicketsTable.jsx   # compact ticket table
│   │   └── Toaster.jsx        # toast notifications
│   └── pages/
│       ├── HelpCenter.jsx     # Tier 0 portal
│       ├── MyTickets.jsx      # student ticket list
│       ├── TrackTicket.jsx     # student tracking + reply + close/reopen
│       ├── AgentWorkspace.jsx  # 3-column agent workspace (queue | ticket | AI)
│       ├── SlaMonitor.jsx     # SLA targets + per-ticket table
│       ├── Rpa.jsx            # simulated RPA workflow
│       ├── Security.jsx       # RA 10173 + RBAC + audit log
│       ├── UsersRoles.jsx     # permission matrix + user roles
│       └── Governance.jsx     # RAID log
└── docs/                      # (this folder) extended docs
```

## 4. Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the built dist
npm run lint       # ESLint
npm run test       # Vitest
```

Requirements: Node 18.18+ (Node 20 recommended, see `.nvmrc`). No environment variables are required.

## 5. Roles and RBAC

Four roles, selectable via the **Demo role** dropdown in the top bar (no real authentication — prototype only):

| Code | Role | Scope |
|---|---|---|
| `s` | Student | Submit/view own tickets, Tier 0 self-service |
| `t` | Tier 1 Agent | Tier 1 queue, triage, RPA trigger |
| `u` | Tier 2 Agent | Tier 2 queue, PII reveal, RPA approval |
| `a` | IT Administrator | Read-only on tickets, user/permission management, audit logs |

Permissions are stored in a 10×4 matrix (`PERM0` in `src/lib/data.js`): 10 features × 4 roles. Features: Submit ticket, View own tickets, View all tickets, Change priority, AI Agent-Assist, Run RPA bot, User management, Audit logs, Resolve & escalate tickets, Reveal PII.

- `can(f)` in `store.jsx` checks `perm[f][roleColumn]`.
- `Guard` in `App.jsx` blocks routes when `role ∉ allowedRoles || !can(f)` and writes a "Denied" audit entry.
- The sidebar hides items a role cannot use (`NAV.filter(n => n.roles.includes(role) && can(n.f))`).
- The matrix is editable live in **Users & Roles**; changes apply immediately and are audit-logged.

## 6. Workflow & triage rules

Source of truth: `src/lib/data.js`.

### Priority (Impact × Urgency)

```
MX = [[1,2,3],[2,3,4],[3,4,4]]   // MX[impact][urgency]
```

Impact: 0 = Campus-wide, 1 = Department/building, 2 = Single user.
Urgency: 0 = High (can't work), 1 = Medium (workaround), 2 = Low (can wait).
Result: P1 (Critical) … P4 (Low).

### SLA targets (24×7 calendar clock)

| Priority | Response | Resolution | Routes to |
|---|---|---|---|
| P1 Critical | 15 min | 4 h | Tier 2 |
| P2 High | 30 min | 8 h | Tier 2 |
| P3 Medium | 2 h | 24 h | Tier 1 |
| P4 Low | 8 h | 3 days | Tier 1 |

- At risk = under 25% of the target time remaining.
- Breach = target time elapsed (flags the ticket for escalation).
- Countdowns are live (re-render every 1s via `useNow`).

### Routing & ownership

- New tickets land in the **Tier 1 queue** with a requester-suggested priority (`triaged: false`).
- Tier 1 confirms the priority (`confirmTriage`); P1/P2 auto-escalate to Tier 2 (`toT2`).
- Re-rating changes priority and **restarts the SLA from creation**; if P1/P2 and still Tier 1, escalates.
- Manual escalation moves ownership to the Tier 2 queue **without changing priority**.
- Agents act only on tickets in their own tier that they have **claimed** (`mine(t)`). Admin is read-only.
- Lifecycle: `New → Triaged → Assigned → In Progress → (Escalated) → Resolved → Closed`.
- A ticket reaches **Closed** only when the requester confirms the fix (`closeTicket`); otherwise it can be reopened.

### Tier 0 self-service (deflection)

`ChatAssistant` matches the user's message against 5 regex rules (`SOL` in `data.js`) and returns KB steps + source. The user can mark it resolved (deflected, counted in analytics) or escalate to a ticket form. Deflection count is tracked in the store (`defl`).

## 7. Feature pages

### Help Center (`/`) — Tier 0 portal
Search over KB topics, AI chat with quick fixes, "My tickets" table, popular topics (collapsible).

### My Tickets (`/tickets`) — student
Lists tickets owned by the current student (`WHO_ME`); opens `TrackTicket`.

### Track Ticket (`/tickets/:id`) — student
Status timeline, team, SLA, conversation + reply, and (when Resolved) "Yes, close ticket / No, reopen".

### Agent Workspace (`/agent/:id?`) — Tier 1/2
Three columns: **Queue** (search/filter by priority & status), **Ticket** (description, conversation, notes, activity, lifecycle, PII field), **Side panel** (SLA, AI Agent-Assist, claim/escalate/RPA/resolve). Selected ticket lives in the URL.

### SLA Monitor (`/sla`)
Priority matrix (impact × urgency), SLA targets & routing table, per-ticket remaining/progress/health table.

### RPA Workflows (`/rpa`)
Simulated password-reset bot: rules, 7-step pipeline with two checks, approve & run, two demo failure toggles (identity mismatch; reset limit / suspended account), execution log.

### Security (`/security`)
RA 10173 principles, PII masking example, RBAC matrix, audit log, login history.

### Users & Roles (`/users`) — Admin only
Permission matrix (toggles) + user list with role assignment. Every change audit-logged.

### Governance (`/governance`)
RAID log (risks, assumptions, issues, dependencies).

## 8. Simulated RPA (password-reset bot)

Rules (`Rpa.jsx`):
1. Trigger: category is "Account & Password" and ticket not resolved.
2. Check 1: student ID + registered phone match the account record.
3. Check 2: no more than 2 resets in the last 24 h; account active (not suspended).
4. Human control: an agent must approve before any credential changes.
5. Exception: any failed check stops the bot, changes nothing, returns the ticket to the agent.

Pipeline (7 steps, `RPA_STEPS` / `RPA_DET` in `src/lib/data.js`):
1. Ticket received — password-reset rule matched.
2. Identity verification (Check 1) — student ID + registered phone match.
3. Reset limit and account status (Check 2) — no more than 2 resets in 24 hours; account active.
4. Credential reset — temporary credential issued (scoped).
5. System update — account system updated.
6. User notification — email sent to requester.
7. Ticket updated — activity logged on ticket.

Flow: trigger from a password-reset ticket → opens `/rpa` → "Approve & run" → 7 steps animate (700 ms each) → on success the ticket is marked `rpa: true` and moved to In Progress. Two demo toggles simulate the failure paths (only one may be on at a time; both are enabled only while the run is "Awaiting approval"):
- **Check 1 — identity mismatch:** the bot stops at step 2, logs a "Failed" row, and records a "Blocked" audit entry.
- **Check 2 — reset limit or account status:** the bot passes Check 1, stops at step 3, logs a "Failed" row, and records a "Blocked" audit entry.

In both failure paths the bot changes nothing, the ticket stays with the agent, and the page shows the matching stop message with the failed step highlighted in red.

## 9. AI Agent-Assist

- **Tier 0 chat**: keyword rules → KB article + steps; source cited; deflection or ticket.
- **Agent-Assist panel** (`AiPanel.jsx`): suggestion, confidence %, KB article, troubleshooting steps, similar resolved tickets, priority recommendation with an "Apply" button, suggested reply with **Accept / Edit / Ignore**. Nothing is sent without a human click; ignored suggestions are logged.
- **ACW 1-click summarizer**: generates a structured summary (issue, troubleshooting, resolution, sentiment, follow-up, suggested note) that must be reviewed, optionally edited, and **saved** before the ticket can be resolved.

AI content is always labelled (`AiBadge`). All AI decisions are audit-logged.

## 10. PII & compliance (RA 10173)

- PII (email, phone, student ID) is **masked by default** everywhere via `mask` in `data.js`.
- Only Tier 2 can reveal, and only with a typed reason (`reveal(id, why)`), which is written to the audit log as "Revealed PII (reason: …)".
- `piiOf(t)` derives contact details from the ticket; masking happens in the UI.
- RBAC matrix, route guards, and audit log are the compliance backbone; the Security page maps the three RA 10173 principles (Transparency, Legitimate purpose, Proportionality).

## 11. Data model (in-memory store)

`store.jsx` holds all state in React `useState` (no backend):

- `tickets`, `notes`, `audit`, `perm`, `users`, `rpa`, `rpaId`, `msg`, `gq`, `rev`, `defl`.
- Mutations: `createTicket`, `rerate`, `claim`, `closeTicket`, `reopen`, `confirmTriage`, `studentReply`, `acceptAi`, `ignoreAi`, `addNote`, `escalate`, `toggleElev`, `genSummary`, `saveSummary`, `resolve`, `triggerRpa`, `runRpa`, `reveal`, `deflect`, `togglePerm`, `setUserRole`.
- Every mutation writes an audit entry via `log(user, action, resource, result)`.

Seed data lives in `src/lib/data.js`: 6 tickets (after removals), 4 audit entries, 5 users, permission matrix, AI samples for 6 ticket IDs, RPA steps.

## 12. Design system

- Tokens are CSS variables in `src/index.css` (light + `.dark`); Tailwind maps them in `tailwind.config.js`.
- Palette: neutral grays for chrome; **blue = interaction/brand only**; green/amber/red = status only.
- Dark mode: stored choice, else OS preference; toggles `.dark` class on `<html>`.
- Reduced-motion respected (`@media (prefers-reduced-motion: reduce)`).
- Base font size 13px (Inter, system-ui fallback).

## 13. Demo flow (scripted)

1. **Student**: Help Center → chat "I can't connect to campus Wi-Fi" → *Still not working* → fill form → ticket created in Tier 1 queue (requester-suggested priority).
2. **Tier 1 Agent**: Agent Workspace → open the new ticket → *Claim ticket* → *Confirm P#* (P1/P2 escalates to Tier 2). Or open CIT-2026-1042 → *Apply* the AI re-rating (impact → P2, escalates to Tier 2).
3. **Tier 1 Agent**: open CIT-2026-1039 (password reset) → *Claim* → *Trigger password-reset bot* → *Approve & run* (try *Simulate identity mismatch* or *Simulate reset limit exceeded or suspended account* for the two failure paths) → *ACW summary (1-click)* → *Save* → *Resolve & close*.
4. **Tier 2 Agent**: sees only Tier 2 tickets → *Claim* → act → resolve. *Reveal* masked PII needs a typed reason (audit-logged).
5. **Student** → My Tickets → open resolved ticket → *Yes, close ticket* (or *No, reopen*).
6. **Admin**: read-only on tickets; Users & Roles (toggle a permission and watch access change), Security, RAID log. Open `/#/security` as Student to see a logged denial.

Role switching is done via the **Demo role** dropdown in the top bar.

## 14. Known limitations

- No backend / no persistence: all state resets on refresh.
- No real authentication: a demo role dropdown swaps identities.
- AI is simulated (keyword rules + pre-written per-ticket outputs); Tier 0 has only 5 regex rules.
- Analytics history is sample data (the Analytics page was removed; only live session data remains where applicable).
- RPA resets and check outcomes are simulated; there is no retry/reset flow or bot registry.
- Bundle is a single chunk (~363 KB) — no code splitting.
- No form validation, confirmations, or undo for destructive actions.
- Direct URL access to `/tickets/:id` is not ownership-checked (IDOR) — prototype only.

## 15. Future work

- Real backend + persistence + authentication (SSO).
- Live LLM with RAG over the KB; AI quality review screen.
- Add RPA retry/reset and a bot registry.
- Business-hours SLA clocks + SLA pause on "waiting on customer".
- Code splitting, form validation, confirmations, undo.
- Ownership checks on ticket routes; session timeout; consent/retention/DSR flows.

---

_Maintained as part of the CampusCare prototype. Last updated with the CampusCare rebrand and analytics removal._
