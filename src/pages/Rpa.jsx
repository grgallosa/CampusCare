import { Check } from "lucide-react";
import { Section, Body, Panel } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Chip, ResultBadge } from "@/components/Badges";
import { RPA_STEPS } from "@/lib/data";
import { useApp } from "@/store";
import { cn } from "@/lib/utils";

const RULES = [
  ["Trigger", "The ticket category is Account & Password and the ticket is not resolved."],
  ["Check 1", "Student ID and registered phone match the account record."],
  ["Check 2", "No more than 2 resets in the last 24 hours; the account is not suspended."],
  ["Human control", "An agent must approve before any credential is changed."],
  ["Exception", "Any failed check stops the bot, changes nothing, and returns the ticket to the agent."],
];

/** Simulated, rules-based RPA workflow (password reset). No real systems are touched. */
export default function Rpa() {
  const { rpa: r, rpaId, runRpa, setRpaFail, setRpaFail2 } = useApp();
  const done = Math.round((r.pct * 7) / 100),
    failed = r.state === "Needs human review",
    idle = !rpaId;
  const stepTone = (i) =>
    r.failAt === i
      ? "border-er bg-ers text-er"
      : i < done
        ? "border-ok bg-oks text-ok"
        : r.state === "Running" && i === done
          ? "border-ac bg-acs text-acx"
          : "border-bd2 bg-sf text-mu";

  return (
    <>
      <PageHeader
        title="Automation"
        description="Password-reset bot: removes a repetitive Tier 1 task, with the agent still in control."
        actions={<Chip c="#D97706">Simulated · demo data</Chip>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Section title="Why automate this">
          <Body>
            <p className="text-pretty">
              Password resets are high-volume, rules-based and identical every time. Manual handling takes about 6
              minutes of agent time; the bot takes about 40 seconds, with the agent only approving.
            </p>
            <Panel className="flex items-baseline justify-between gap-3">
              <span className="text-mu">Agent time saved per run</span>
              <b className="text-lg tabular-nums text-ok">~5 min</b>
            </Panel>
          </Body>
        </Section>

        <Section title="Bot rules">
          <div className="divide-y divide-bd">
            {RULES.map(([k, v]) => (
              <div key={k} className="flex gap-3 px-4 py-2.5">
                <span className="w-24 shrink-0 text-xs font-medium text-mu">{k}</span>
                <p className="text-pretty">{v}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {idle ? (
        <Section>
          <Body>
            <p className="text-mu">
              No run yet. Open a password-reset ticket (for example <b>CIT-2026-1039</b>) in the Agent Workspace and
              select “Trigger password-reset bot”.
            </p>
          </Body>
        </Section>
      ) : (
        <>
          <Section
            title="Password reset"
            action={<Chip c={failed ? "#DC2626" : r.state === "Completed" ? "#16A34A" : "#2563EB"}>{r.state}</Chip>}
          >
            <Body className="gap-3">
              <ol className="flex flex-wrap items-center gap-1">
                {RPA_STEPS.map((n, i) => (
                  <li key={n} className="flex items-center gap-1">
                    <span
                      className={cn("flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs", stepTone(i))}
                    >
                      {i < done ? (
                        <Check className="size-3" aria-hidden="true" />
                      ) : (
                        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                      )}
                      {n}
                    </span>
                    {i < RPA_STEPS.length - 1 && <i className="h-px w-3 bg-bd2" aria-hidden="true" />}
                  </li>
                ))}
              </ol>

              <div className="h-1.5 overflow-hidden rounded-full bg-b2" aria-hidden="true">
                <div
                  className="h-full origin-left rounded-full bg-ac transition-transform duration-500 ease-out"
                  style={{ transform: `scaleX(${r.pct / 100})` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" disabled={r.state !== "Awaiting approval"} onClick={runRpa}>
                    Approve &amp; run bot
                  </Button>
                  <label className="flex items-center gap-2 text-xs text-mu">
                    <Switch
                      checked={r.fail}
                      disabled={r.state !== "Awaiting approval"}
                      onCheckedChange={setRpaFail}
                      aria-label="Simulate identity mismatch"
                    />
                    Simulate identity mismatch
                  </label>
                  <label className="flex items-center gap-2 text-xs text-mu">
                    <Switch
                      checked={r.fail2}
                      disabled={r.state !== "Awaiting approval"}
                      onCheckedChange={setRpaFail2}
                      aria-label="Simulate reset limit exceeded or suspended account"
                    />
                    Simulate reset limit exceeded or suspended account
                  </label>
                </div>
                <span className="text-xs tabular-nums text-mu">{r.pct}%</span>
              </div>

              {failed && (
                <Panel className="bg-ers">
                  <p className="text-er">
                    {r.failAt === 2
                      ? "Bot stopped at Check 2: reset limit or account status."
                      : "Bot stopped at Check 1: identity mismatch."}{" "}
                    No changes were made. The ticket is back with the agent for manual review.
                  </p>
                </Panel>
              )}
            </Body>
          </Section>

          <Section title="Execution log">
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead>
                  <tr>
                    <th scope="col">Time</th>
                    <th scope="col">Step</th>
                    <th scope="col">Detail</th>
                    <th scope="col">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {r.log.map((l, i) => (
                    <tr key={i}>
                      <td className="nw tabular-nums">{l[0]}</td>
                      <td className="nw">{l[1]}</td>
                      <td className="text-mu">{l[2]}</td>
                      <td>
                        <ResultBadge>{l[3]}</ResultBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </>
      )}
    </>
  );
}
