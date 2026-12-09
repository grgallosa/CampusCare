import { Section } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page";
import { Select } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Chip } from "@/components/Badges";
import { PF, RL, ROLES } from "@/lib/data";
import { useApp } from "@/store";

export default function UsersRoles() {
  const { perm, togglePerm, users, setUserRole } = useApp();

  return (
    <>
      <PageHeader
        title="Users & Roles"
        description="Manage who can do what. Every change is written to the audit log."
      />

      <Section title="Permissions" description="Changes apply immediately to the demo roles.">
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Permission</th>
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
                  {RL.map((r, j) => (
                    <td key={r} className="text-center">
                      <Switch
                        checked={!!perm[i][j]}
                        disabled={j === 3 && (i === 6 || i === 7)}
                        onCheckedChange={() => togglePerm(i, j)}
                        aria-label={`${f}: ${r}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Users" description={`${users.length} accounts in the demo directory.`}>
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col">Last active</th>
              </tr>
            </thead>
            <tbody>
              {users.map(([n, e, r, st, la], i) => (
                <tr key={n}>
                  <td className="nw font-medium">{n}</td>
                  <td className="nw text-mu">{e}</td>
                  <td>
                    <Select
                      aria-label={`Role for ${n}`}
                      className="w-auto"
                      value={r}
                      onChange={(ev) => setUserRole(i, ev.target.value)}
                    >
                      {ROLES.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </Select>
                  </td>
                  <td className="nw">
                    <Chip c={st === "Active" ? "#16A34A" : "#DC2626"}>{st}</Chip>
                  </td>
                  <td className="nw text-mu">{la}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
