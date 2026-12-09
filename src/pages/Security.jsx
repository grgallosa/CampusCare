import { Check, Lock, Minus } from "lucide-react";
import { Section, Body } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page";
import { Chip, ResultBadge } from "@/components/Badges";
import { PF, RL } from "@/lib/data";
import { useApp } from "@/store";

const LOGINS = [
  ["g••••••@student.edu", "Sign in", "Chrome · Windows", "10:31 AM", "Success"],
  ["m••••••@campus.edu", "Sign in", "Edge · Windows", "09:58 AM", "Success"],
  ["j•••••@student.edu", "Sign in", "Safari · iOS", "09:12 AM", "Failed (3 attempts)"],
  ["r•••••@campus.edu", "Role check", "Chrome · macOS", "08:47 AM", "Success"],
];

/** Data Privacy Act of 2012 (RA 10173), Sec. 11 general principles. */
const PRINCIPLES = [
  [
    "Transparency",
    "People know what data is collected, why, and who sees it.",
    "The ticket form states what is collected and why; AI content is labelled; every reveal and denial is visible in the audit log.",
  ],
  [
    "Legitimate purpose",
    "Data is used only for a declared, lawful purpose.",
    "Contact details and student ID are used only to resolve the ticket and verify identity for the password-reset bot. A Tier 2 reveal needs a typed reason.",
  ],
  [
    "Proportionality",
    "Only the data needed is collected, shown and kept.",
    "Fields are masked by default, Tier 1 sees the minimum, PII is masked before any AI use, and each role gets only the permissions it needs (RBAC).",
  ],
];

export default function Security() {
  const { audit, perm } = useApp();

  return (
    <>
      <PageHeader
        title="Security"
        description="Privacy and access controls under RA 10173 (Data Privacy Act)."
        actions={
          <>
            <Chip c="#16A34A">PII protected</Chip>
            <Chip c="#2563EB">RBAC enabled</Chip>
            <Chip c="#2563EB">Access logged</Chip>
          </>
        }
      />

      <Section title="RA 10173 principles applied">
        <div className="divide-y divide-bd">
          {PRINCIPLES.map(([name, means, how]) => (
            <div key={name} className="grid gap-1 px-4 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
              <h4 className="text-[13px] font-semibold">{name}</h4>
              <div className="flex flex-col gap-1">
                <p className="text-mu">{means}</p>
                <p className="text-pretty">
                  <span className="text-mt">In CampusCare: </span>
                  {how}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Role-based access control"
        description="Each role gets only the permissions it needs. Admin can change this in Users & Roles."
      >
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                {RL.map((r) => (
                  <th key={r} scope="col" className="text-center">
                    {r}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PF.map((f, i) => (
                <tr key={f}>
                  <td className="nw">{f}</td>
                  {perm[i].map((v, j) => (
                    <td key={j} className="text-center">
                      {v ? (
                        <Check className="mx-auto size-3.5 text-ok" aria-label="Allowed" />
                      ) : (
                        <Minus className="mx-auto size-3.5 text-mt" aria-label="Not allowed" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Body className="flex-row flex-wrap items-center gap-4 border-t border-bd py-2.5 text-xs text-mu">
          <span className="flex items-center gap-1.5">
            <Check className="size-3.5 text-ok" aria-hidden="true" /> Allowed
          </span>
          <span className="flex items-center gap-1.5">
            <Minus className="size-3.5 text-mt" aria-hidden="true" /> Not allowed
          </span>
        </Body>
      </Section>

      <div className="grid gap-4 xl:grid-cols-2">
        <Section title="Audit log" description="Every ticket action, denial and PII reveal.">
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Action</th>
                  <th scope="col">Resource</th>
                  <th scope="col">Time</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {audit.slice(0, 12).map((a, i) => (
                  <tr key={i}>
                    <td className="nw">{a[0]}</td>
                    <td>{a[1]}</td>
                    <td className="nw text-mu">{a[2]}</td>
                    <td className="nw tabular-nums">{a[3]}</td>
                    <td className="nw">
                      <ResultBadge>{a[4]}</ResultBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Login and activity history">
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Event</th>
                  <th scope="col">Device</th>
                  <th scope="col">Time</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {LOGINS.map((a, i) => (
                  <tr key={i}>
                    <td className="nw">{a[0]}</td>
                    <td>{a[1]}</td>
                    <td className="nw text-mu">{a[2]}</td>
                    <td className="nw tabular-nums">{a[3]}</td>
                    <td className="nw">
                      <ResultBadge>{a[4]}</ResultBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Body className="border-t border-bd">
            <p className="flex items-start gap-1.5 text-xs text-mu">
              <Lock className="mt-px size-3 shrink-0" aria-hidden="true" />
              Repeated failed sign-ins lock the account after 3 attempts. Every event above is retained for the audit
              period.
            </p>
          </Body>
        </Section>
      </div>
    </>
  );
}
