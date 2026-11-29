import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { PL } from "@/lib/data";

const CHIP =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-4";

/** Generic chip: optional colour dot + label. */
export const Chip = ({ c, children, className }) => (
  <span className={cn(CHIP, "border-bd2 bg-b2 text-mu", className)}>
    {c && <i className="size-1.5 shrink-0 rounded-full" style={{ background: c }} />}
    {children}
  </span>
);

/** Status carries meaning through tint + label, never colour alone. */
const ST_TONE = {
  New: "border-bd2 bg-b2 text-mu",
  Open: "border-bd2 bg-b2 text-mu",
  Submitted: "border-bd2 bg-b2 text-mu",
  Triaged: "border-ac bg-acs text-acx",
  Assigned: "border-ac bg-acs text-acx",
  "In Progress": "border-ac bg-acs text-acx",
  Escalated: "border-wr bg-wrs text-wr",
  Resolved: "border-ok bg-oks text-ok",
  Closed: "border-bd2 bg-b2 text-mu",
  Breached: "border-er bg-ers text-er",
  "At Risk": "border-wr bg-wrs text-wr",
  Healthy: "border-ok bg-oks text-ok",
};

export const StatusBadge = ({ s }) => (
  <span className={cn(CHIP, ST_TONE[s] || "border-ac bg-acs text-acx")}>{s}</span>
);

/** Priority is the queue's sort key, so it gets real colour weight at P1/P2. */
const P_TONE = {
  1: "border-er bg-ers text-er",
  2: "border-wr bg-wrs text-wr",
  3: "border-bd2 bg-b2 text-mu",
  4: "border-bd2 bg-b2 text-mu",
};

export const PriorityBadge = ({ p, short }) => (
  <span className={cn(CHIP, P_TONE[p] || P_TONE[3])} title={`P${p} · ${PL[p]}`}>
    <i className="size-1.5 shrink-0 rounded-full bg-current opacity-80" />
    {short ? `P${p}` : `P${p} · ${PL[p]}`}
  </span>
);

/** AI content is always labelled and always wears the brand tint. */
export const AiBadge = ({ children = "AI" }) => (
  <span className={cn(CHIP, "border-ac bg-acs text-acx")}>
    <Sparkles className="size-3 shrink-0" aria-hidden="true" />
    {children}
  </span>
);

/** Outcome badge for audit, RPA and login rows. */
const resultTone = (r) =>
  /denied|blocked|failed|missed|overdue|breached/i.test(r)
    ? "border-er bg-ers text-er"
    : /open|risk|review|stopped|pending/i.test(r)
      ? "border-wr bg-wrs text-wr"
      : /planned|known|accepted|n\/a/i.test(r)
        ? "border-bd2 bg-b2 text-mu"
        : "border-ok bg-oks text-ok";

export const ResultBadge = ({ children }) => (
  <span className={cn(CHIP, resultTone(String(children)))}>{children}</span>
);

const RAID_TONE = {
  Risk: "border-er bg-ers text-er",
  Issue: "border-wr bg-wrs text-wr",
  Assumption: "border-ac bg-acs text-acx",
  Dependency: "border-bd2 bg-b2 text-mu",
};

export const RaidBadge = ({ children }) => (
  <span className={cn(CHIP, RAID_TONE[children] || RAID_TONE.Dependency)}>{children}</span>
);
