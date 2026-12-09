import { Link } from "react-router-dom";
import { Ticket } from "lucide-react";
import { PriorityBadge, StatusBadge } from "./Badges";
import { isDone } from "@/lib/data";
import { Sla } from "./Sla";
import { EmptyState } from "./ui/page";

/** Compact ticket table used on the Help Center and My Tickets. */
export default function TicketsTable({ rows, base = "/tickets", empty }) {
  if (!rows.length) {
    return (
      empty || (
        <EmptyState icon={Ticket} title="No tickets yet">
          Tickets you open will appear here with their status and SLA.
        </EmptyState>
      )
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="tbl">
        <thead>
          <tr>
            <th scope="col">Ticket</th>
            <th scope="col">Issue</th>
            <th scope="col">Priority</th>
            <th scope="col">Status</th>
            <th scope="col" className="text-right">
              SLA
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id}>
              <td className="nw">
                <Link
                  className="rounded font-medium text-acx underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foc"
                  to={`${base}/${t.id}`}
                >
                  {t.id}
                </Link>
              </td>
              <td className="max-w-[40ch] truncate">{t.issue}</td>
              <td>
                <PriorityBadge p={t.p} short />
              </td>
              <td>
                <StatusBadge s={t.st} />
              </td>
              <td className="nw text-right">
                {isDone(t) ? <span className="text-mt">—</span> : <Sla end={t.end} total={t.tot} />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
