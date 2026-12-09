import { Section, Body } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page";
import { PriorityBadge } from "@/components/Badges";
import { Health, Sla, SlaBar, isRisk } from "@/components/Sla";
import { Metrics, BarList } from "@/components/Metrics";
import { IMP, PL, isDone, MX, RSX, RTX } from "@/lib/data";
import { useNow } from "@/lib/hooks";
import { useApp } from "@/store";

export default function SlaMonitor() {
  const { tickets } = useApp();
  const now = useNow();
  const open = tickets.filter((t) => !isDone(t));
  const closed = tickets.filter(isDone);
  const atRisk = open.filter((t) => isRisk(t.end, t.tot, now)).length;
  const breached = open.filter((t) => t.end < now).length;
  const met = closed.filter((t) => t.done && t.done <= t.end).length;
  const byPriority = [1, 2, 3, 4].map((p) => [`P${p} · ${PL[p]}`, open.filter((t) => t.p === p).length]);

  return (
    <>
      <PageHeader title="SLA Monitor" description="Targets by priority, and every open ticket against its clock." />

      <Metrics
        items={[
          ["Open tickets", open.length, "Across both tiers"],
          ["At risk", atRisk, "Under 25% of target left"],
          ["Breached", breached, "Past the resolution target"],
          ["Met on close", closed.length ? `${met}/${closed.length}` : "—", "Closed inside target"],
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Section title="Priority matrix" description="Impact × urgency decides the priority.">
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Impact / Urgency</th>
                  <th scope="col">High</th>
                  <th scope="col">Medium</th>
                  <th scope="col">Low</th>
                </tr>
              </thead>
              <tbody>
                {IMP.map((n, i) => (
                  <tr key={n}>
                    <td className="nw">{n}</td>
                    {MX[i].map((p, j) => (
                      <td key={j}>
                        <PriorityBadge p={p} short />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="SLA targets and routing">
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Priority</th>
                  <th scope="col">Response</th>
                  <th scope="col">Resolution</th>
                  <th scope="col">Clock</th>
                  <th scope="col">Routes to</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map((p) => (
                  <tr key={p}>
                    <td>
                      <PriorityBadge p={p} />
                    </td>
                    <td>{RTX[p - 1]}</td>
                    <td>{RSX[p - 1]}</td>
                    <td className="text-mu">24×7</td>
                    <td>{p < 3 ? "Tier 2" : "Tier 1"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Body className="gap-2 border-t border-bd">
            <p className="text-[11px] font-medium uppercase tracking-[0.05em] text-mu">Open tickets by priority</p>
            <BarList rows={byPriority} />
          </Body>
        </Section>
      </div>

      <Section
        title="Open tickets"
        description="Priority comes from impact × urgency. Escalation moves ownership but never changes priority; a re-rate recalculates the SLA from creation."
      >
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Ticket</th>
                <th scope="col">Priority</th>
                <th scope="col">Remaining</th>
                <th scope="col" className="w-1/3">
                  Progress
                </th>
                <th scope="col">Health</th>
              </tr>
            </thead>
            <tbody>
              {open.map((t) => (
                <tr key={t.id}>
                  <td className="nw tabular-nums">{t.id}</td>
                  <td>
                    <PriorityBadge p={t.p} short />
                  </td>
                  <td className="nw">
                    <Sla end={t.end} total={t.tot} />
                  </td>
                  <td>
                    <SlaBar end={t.end} total={t.tot} />
                  </td>
                  <td className="nw">
                    <Health end={t.end} total={t.tot} />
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
