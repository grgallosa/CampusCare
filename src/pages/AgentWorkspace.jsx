import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, Lock, Minus, SearchX } from "lucide-react";
import { Section, Body, Panel, Stat } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { AiBadge, Chip, PriorityBadge, StatusBadge } from "@/components/Badges";
import { Sla, SlaBar } from "@/components/Sla";
import Lifecycle from "@/components/Lifecycle";
import AiPanel from "@/components/AiPanel";
import { EmptyState, PageHeader } from "@/components/ui/page";
import { IMP, RT, URG, piiOf, mask, isDone } from "@/lib/data";
import { useApp } from "@/store";
import { cn } from "@/lib/utils";

/** Three columns: Queue | Ticket | SLA + AI Agent-Assist. Selected ticket lives in the URL (/agent/:id). */
export default function AgentWorkspace() {
  const { tickets, gq, role, own } = useApp(),
    { id } = useParams();
  const open = tickets.filter((t) => !isDone(t) && (role === "a" || own(t)));
  const rows = [...open].sort((a, b) => a.p - b.p || a.end - b.end);
  const sel = tickets.find((t) => t.id === id) || rows[0] || tickets[0];

  return (
    <>
      <PageHeader
        title="Agent Workspace"
        description="Queue, ticket detail and SLA in one view. Priority and SLA are derived from impact × urgency."
      />
      <div className="grid items-start gap-4 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr_320px]">
        <Queue rows={rows} selId={sel.id} initial={gq} />
        <TicketPanel t={sel} />
        <div className="flex flex-col gap-4 lg:col-span-2 xl:col-span-1">
          <SidePanel t={sel} />
        </div>
      </div>
    </>
  );
}

function Queue({ rows, selId, initial }) {
  const [q, setQ] = useState(initial),
    [p, setP] = useState(""),
    [s, setS] = useState("");
  useEffect(() => setQ(initial), [initial]);
  const list = rows.filter(
    (t) =>
      (!q || (t.id + t.issue + t.who).toLowerCase().includes(q.toLowerCase())) &&
      (!p || "P" + t.p === p) &&
      (!s || t.st === s),
  );
  const filtered = q || p || s;

  return (
    <Section className="lg:sticky lg:top-[68px]">
      <div className="flex items-center justify-between gap-2 border-b border-bd px-3 py-2.5">
        <h3>Queue</h3>
        <span className="text-[11px] tabular-nums text-mu">
          {list.length} of {rows.length}
        </span>
      </div>
      <div className="flex flex-col gap-2 p-2.5">
        <Input
          aria-label="Search tickets"
          placeholder="Search queue…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="grid grid-cols-2 gap-2">
          <Select aria-label="Priority" value={p} onChange={(e) => setP(e.target.value)}>
            <option value="">Priority</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={`P${n}`}>{`P${n}`}</option>
            ))}
          </Select>
          <Select aria-label="Status" value={s} onChange={(e) => setS(e.target.value)}>
            <option value="">Status</option>
            {["New", "Assigned", "In Progress", "Escalated"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </Select>
        </div>
        {filtered && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setQ("");
              setP("");
              setS("");
            }}
          >
            Clear filters
          </Button>
        )}
      </div>
      <div className="max-h-[calc(100vh-300px)] overflow-y-auto border-t border-bd">
        {list.map((t) => (
          <Link
            key={t.id}
            to={`/agent/${t.id}`}
            aria-current={t.id === selId ? "true" : undefined}
            className={cn(
              "grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-bd px-3 py-2.5 last:border-0",
              "transition-colors duration-150 hover:bg-b2",
              "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foc",
              t.id === selId && "bg-acs hover:bg-acs",
            )}
          >
            <PriorityBadge p={t.p} short />
            <span className="min-w-0">
              <span className="flex items-baseline gap-1.5">
                <b className="tabular-nums">#{t.id.split("-").pop()}</b>
                <span className="truncate text-mu">{t.issue}</span>
              </span>
              <span className="mt-0.5 block truncate text-[11px] text-mt">
                {t.who} · {t.tier}
              </span>
            </span>
            <Sla end={t.end} total={t.tot} />
          </Link>
        ))}
        {!list.length && (
          <EmptyState icon={SearchX} title="No tickets match">
            {filtered ? "Try clearing the filters." : "This queue is empty."}
          </EmptyState>
        )}
      </div>
    </Section>
  );
}

function TicketPanel({ t }) {
  const { genSummary, saveSummary, addNote, can, mine } = useApp();
  const [note, setNote] = useState(""),
    [edit, setEdit] = useState(false),
    [sv, setSv] = useState({});
  const s = t.sum;

  const summaryRows = s
    ? [
        ["Issue", s.issue],
        ["Troubleshooting", s.tshoot],
        ["Resolution", s.resolution],
        ["Sentiment", s.sentiment],
        ["Follow-up", s.follow],
        ["Suggested note", s.note],
      ]
    : [];

  return (
    <Section>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-bd px-4 py-3">
        <div className="min-w-0">
          <h2>{t.issue}</h2>
          <p className="mt-0.5 text-xs text-mu">
            {t.id} · {t.who} · {t.loc}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PriorityBadge p={t.p} />
          <StatusBadge s={t.st} />
          <Button size="sm" disabled={!(can(8) && mine(t))} onClick={() => genSummary(t.id)}>
            ACW summary
          </Button>
        </div>
      </div>

      {s && (
        <div className="px-4 pt-3">
          <Panel className="flex flex-col gap-2 bg-acs">
            <div className="flex items-center justify-between gap-2">
              <AiBadge>AI summary · review before saving</AiBadge>
              {s.saved && <Chip c="#16A34A">Saved</Chip>}
            </div>
            <div className="flex flex-col gap-1">
              {summaryRows.map(([k, v]) => (
                <p key={k} className="text-[13px]">
                  <span className="font-medium text-mu">{k}: </span>
                  {v}
                </p>
              ))}
            </div>
            <div className="mt-0.5 flex gap-2">
              <Button
                size="sm"
                onClick={() => {
                  setSv({ issue: s.issue, tshoot: s.tshoot, resolution: s.resolution, follow: s.follow, note: s.note });
                  setEdit(true);
                }}
              >
                Edit
              </Button>
              <Button size="sm" variant="primary" onClick={() => saveSummary(t.id, {})}>
                {s.saved ? "Saved" : "Save"}
              </Button>
            </div>
          </Panel>
          <Dialog open={edit} onOpenChange={setEdit}>
            <DialogContent
              title="Edit summary"
              description="Correct the AI draft before it is saved to the ticket."
              footer={
                <>
                  <DialogClose asChild>
                    <Button>Cancel</Button>
                  </DialogClose>
                  <Button
                    variant="primary"
                    onClick={() => {
                      saveSummary(t.id, sv);
                      setEdit(false);
                    }}
                  >
                    Save
                  </Button>
                </>
              }
            >
              <div className="flex flex-col gap-2.5">
                {[
                  ["issue", "Issue"],
                  ["tshoot", "Troubleshooting performed"],
                  ["resolution", "Resolution"],
                  ["follow", "Follow-up"],
                  ["note", "Suggested note"],
                ].map(([k, l]) => (
                  <Field key={k} label={l}>
                    <Textarea rows={2} value={sv[k] || ""} onChange={(e) => setSv({ ...sv, [k]: e.target.value })} />
                  </Field>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}

      <div className="px-4 pt-3">
        <Lifecycle status={t.st} />
      </div>

      <Tabs defaultValue="d" key={t.id} className="mt-2">
        <TabsList>
          {[
            ["d", "Description"],
            ["c", "Conversation"],
            ["n", "Notes"],
            ["a", "Activity"],
          ].map(([v, l]) => (
            <TabsTrigger key={v} value={v}>
              {l}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="d">
          <Body className="gap-3">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
              <Stat label="Requester">{t.who}</Stat>
              <Stat label="Assigned">{t.as}</Stat>
              <Stat label="Location">{t.loc}</Stat>
              <Stat label="Category">{t.cat}</Stat>
            </div>
            <p className="border-t border-bd pt-3 text-pretty">{t.desc}</p>
            {t.dev && <p className="text-xs text-mu">Device: {t.dev}</p>}
            {t.att && <p className="text-xs text-mu">Attachment: {t.att}</p>}
            <PiiField t={t} />
          </Body>
        </TabsContent>

        <TabsContent value="c">
          <Body className="gap-2">
            {t.msgs.length ? (
              t.msgs.map((m, i) => (
                <div key={i} className="rounded-md bg-b2 px-3 py-2">
                  <div className="text-[11px] text-mu">
                    {m[0]} · {m[1]}
                  </div>
                  <p className="mt-0.5 text-pretty">{m[2]}</p>
                </div>
              ))
            ) : (
              <p className="text-mu">No messages yet.</p>
            )}
          </Body>
        </TabsContent>

        <TabsContent value="n">
          <Body className="gap-2">
            {t.notes.length ? (
              t.notes.map((n, i) => (
                <p key={i} className="rounded-md bg-b2 px-3 py-2 text-pretty">
                  {n}
                </p>
              ))
            ) : (
              <p className="text-mu">No internal notes yet.</p>
            )}
            <div className="mt-1 flex gap-2">
              <Input
                aria-label="Internal note"
                placeholder="Add an internal note…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && note.trim()) {
                    addNote(t.id, note.trim());
                    setNote("");
                  }
                }}
              />
              <Button
                disabled={!mine(t) || !note.trim()}
                onClick={() => {
                  addNote(t.id, note.trim());
                  setNote("");
                }}
              >
                Add
              </Button>
            </div>
          </Body>
        </TabsContent>

        <TabsContent value="a">
          <Body className="gap-0">
            <ol className="flex flex-col">
              {t.act.map((a, i) => (
                <li key={i} className="flex gap-3 pb-3 last:pb-0">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-bd2" aria-hidden="true" />
                  <p className="text-pretty">
                    <span className="text-xs tabular-nums text-mu">{a[0]}</span> {a[1]}
                  </p>
                </li>
              ))}
            </ol>
          </Body>
        </TabsContent>
      </Tabs>
    </Section>
  );
}

/** Escalation rule: Tier 1 → Tier 2 when impact is broad, half the resolution time is gone, or elevated access is needed. */
function SidePanel({ t }) {
  const { rerate, escalate, toggleElev, resolve, triggerRpa, confirmTriage, claim, own, mine, me, can } = useApp();
  const nav = useNavigate();
  const res = isDone(t),
    canWork = can(8) && mine(t),
    canRpa = can(5) && mine(t);
  const crit = [
    ["Impact is department, building or campus", t.imp < 2],
    ["Half the resolution time is used", (Date.now() - t.t0) / (t.end - t.t0) >= 0.5],
    ["Needs elevated access", t.elev],
    ["SLA already breached", Date.now() > t.end],
  ];

  return (
    <>
      <Section title="SLA">
        <Body className="gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-mu">Response</span>
              {t.resp ? <b className="text-ok">Responded</b> : <Sla end={t.rend} total={RT[t.p]} long />}
            </div>
            <SlaBar end={t.rend} total={RT[t.p]} className="mt-1.5" />
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-mu">Resolution</span>
              <Sla end={t.end} total={t.tot} long />
            </div>
            <SlaBar end={t.end} total={t.tot} className="mt-1.5" />
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-bd pt-3">
            <Field label="Impact">
              <Select
                disabled={!(can(3) && mine(t))}
                value={t.imp}
                onChange={(e) => rerate(t.id, +e.target.value, t.urg)}
              >
                {IMP.map((n, i) => (
                  <option key={n} value={i}>
                    {n}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Urgency">
              <Select
                disabled={!(can(3) && mine(t))}
                value={t.urg}
                onChange={(e) => rerate(t.id, t.imp, +e.target.value)}
              >
                {URG.map((n, i) => (
                  <option key={n} value={i}>
                    {n}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <p className="flex flex-wrap items-center gap-1.5 text-xs text-mu">
            <PriorityBadge p={t.p} short /> from impact × urgency · {t.tier} Support
          </p>
          {!t.triaged && (
            <div className="flex flex-wrap items-center gap-2">
              <Chip c="#D97706">Requester-suggested</Chip>
              <Button size="sm" disabled={!(can(3) && mine(t))} onClick={() => confirmTriage(t.id)}>
                Confirm P{t.p}
              </Button>
            </div>
          )}
        </Body>
      </Section>

      <AiPanel t={t} />

      <Section title="Actions">
        <Body className="gap-3">
          {own(t) && !res && t.as !== me && (
            <Button size="sm" variant="primary" onClick={() => claim(t.id)}>
              Claim ticket
            </Button>
          )}
          {!mine(t) && !res && (
            <p className="flex items-start gap-1.5 text-xs text-mu">
              <Lock className="mt-px size-3 shrink-0" aria-hidden="true" />
              {own(t) ? "Claim this ticket to act on it." : `Read-only — this ticket belongs to ${t.tier}.`}
            </p>
          )}

          <div className="border-t border-bd pt-3">
            <p className="mb-1.5 text-xs font-medium text-mu">Escalate to Tier 2 when</p>
            <ul className="flex flex-col gap-1">
              {crit.map(([label, on]) => (
                <li key={label} className={cn("flex items-start gap-1.5 text-xs", on ? "text-tx" : "text-mt")}>
                  {on ? (
                    <AlertTriangle className="mt-px size-3.5 shrink-0 text-wr" aria-hidden="true" />
                  ) : (
                    <Minus className="mt-px size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => toggleElev(t.id)}>
                {t.elev ? "Clear flag" : "Flag elevated access"}
              </Button>
              <Button size="sm" disabled={!canWork || t.tier === "Tier 2" || res} onClick={() => escalate(t.id)}>
                Escalate
              </Button>
            </div>
          </div>

          <div className="border-t border-bd pt-3">
            <Button
              size="sm"
              className="w-full"
              disabled={!canRpa || t.cat !== "Account & Password" || res}
              onClick={() => {
                triggerRpa(t.id);
                nav("/rpa");
              }}
            >
              {t.cat === "Account & Password" ? "Trigger password-reset bot" : "RPA applies to password resets only"}
            </Button>
            {!canRpa && (
              <p className="mt-1 flex items-center gap-1 text-xs text-mt">
                <Lock className="size-3" aria-hidden="true" /> RPA isn’t permitted for your role.
              </p>
            )}
          </div>

          <Button
            variant="primary"
            className="w-full"
            disabled={res || !canWork || !t.sum?.saved}
            onClick={() => resolve(t.id)}
          >
            {res ? "Resolved" : t.sum?.saved ? "Resolve & close" : "Save ACW summary to close"}
          </Button>
        </Body>
      </Section>
    </>
  );
}

/** RA 10173: PII is masked by default. Only Tier 2 can reveal it, with a typed reason that is written to the audit log. */
function PiiField({ t }) {
  const { can, rev, reveal } = useApp(),
    [why, setWhy] = useState(""),
    p = piiOf(t),
    shown = rev[t.id];
  return (
    <Panel className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-mu">Contact · RA 10173</span>
        {shown ? <Chip c="#D97706">Revealed · logged</Chip> : <Chip c="#16A34A">Masked</Chip>}
      </div>
      <p className="tabular-nums">
        {shown
          ? `${p.email} · ${p.phone} · ${p.sid}`
          : `${mask.email(p.email)} · ${mask.phone(p.phone)} · ${mask.sid(p.sid)}`}
      </p>
      {!shown &&
        (can(9) ? (
          <div className="flex gap-2">
            <Input
              aria-label="Reason to reveal"
              placeholder="Reason to reveal (required)"
              value={why}
              onChange={(e) => setWhy(e.target.value)}
            />
            <Button size="sm" disabled={!why.trim()} onClick={() => reveal(t.id, why.trim())}>
              Reveal
            </Button>
          </div>
        ) : (
          <p className="flex items-center gap-1 text-xs text-mt">
            <Lock className="size-3" aria-hidden="true" /> Revealing contact details requires Tier 2.
          </p>
        ))}
    </Panel>
  );
}
