import { Section } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page";
import { RaidBadge, ResultBadge } from "@/components/Badges";

const RAID = [
  [
    "Risk",
    "AI suggests a wrong fix or priority",
    "Medium / High",
    "AI Specialist",
    "Agent must Accept, Edit or Ignore; confidence and KB source shown; ignored suggestions logged",
    "Mitigated",
  ],
  [
    "Risk",
    "Bot resets the wrong account",
    "Low / High",
    "RPA Lead",
    "ID + phone check, agent approval, bot stops on mismatch",
    "Mitigated",
  ],
  [
    "Risk",
    "PII exposed to Tier 1 or in AI prompts",
    "Medium / High",
    "Compliance Auditor",
    "Fields masked by default; Tier 2 reveal needs a reason and is audited; mask before AI use",
    "Mitigated",
  ],
  [
    "Risk",
    "Requester overstates impact to jump the queue",
    "Medium / Medium",
    "Project Manager",
    "Agent verifies and can re-rate; re-rate is logged and SLA recalculated",
    "Open",
  ],
  [
    "Risk",
    "P1/P2 SLA breach",
    "Low / High",
    "Project Manager",
    "24×7 clocks, amber “At risk” alert when under 25% of the target time is left, breach flagged as an escalation criterion",
    "Mitigated",
  ],
  [
    "Assumption",
    "Campus directory exposes a scoped password-reset API",
    "n/a",
    "RPA Lead",
    "Validate with campus IT before go-live",
    "Open",
  ],
  [
    "Assumption",
    "Students have a registered phone number on file",
    "n/a",
    "Compliance Auditor",
    "Fallback: bot stops and agent verifies manually",
    "Open",
  ],
  [
    "Assumption",
    "KB articles are kept current by IT staff",
    "n/a",
    "Project Manager",
    "Review owner and date on each article",
    "Open",
  ],
  [
    "Issue",
    "Prototype AI output is pre-written (no live LLM)",
    "n/a",
    "AI Specialist",
    "Disclosed here and in the pitch; production would call an LLM",
    "Known",
  ],
  ["Issue", "No backend: data resets on refresh", "n/a", "UI/UX Lead", "Out of scope per handout", "Accepted"],
  [
    "Dependency",
    "Campus SSO and ticketing integration",
    "n/a",
    "Project Manager",
    "Needed for real user data",
    "Planned",
  ],
  [
    "Dependency",
    "LLM provider with a data-processing agreement (RA 10173)",
    "n/a",
    "Compliance Auditor",
    "Select provider before production",
    "Planned",
  ],
];

const TYPES = ["Risk", "Assumption", "Issue", "Dependency"];

export default function Governance() {
  const counts = TYPES.map((t) => [t, RAID.filter((r) => r[0] === t).length]);

  return (
    <>
      <PageHeader
        title="RAID log"
        description="Risks, assumptions, issues and dependencies — each with an owner and a mitigation."
      />

      <div className="flex flex-wrap gap-2">
        {counts.map(([t, n]) => (
          <span key={t} className="inline-flex items-center gap-2 rounded-lg border border-bd bg-sf px-3 py-1.5">
            <RaidBadge>{t}</RaidBadge>
            <b className="tabular-nums">{n}</b>
          </span>
        ))}
      </div>

      <Section title="RAID log">
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col">Item</th>
                <th scope="col">Likelihood / Impact</th>
                <th scope="col">Owner</th>
                <th scope="col">Mitigation / Action</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {RAID.map((r, i) => (
                <tr key={i}>
                  <td className="nw">
                    <RaidBadge>{r[0]}</RaidBadge>
                  </td>
                  <td className="min-w-[22ch] font-medium">{r[1]}</td>
                  <td className="nw text-mu">{r[2]}</td>
                  <td className="nw text-mu">{r[3]}</td>
                  <td className="min-w-[30ch] text-mu">{r[4]}</td>
                  <td className="nw">
                    <ResultBadge>{r[5]}</ResultBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
