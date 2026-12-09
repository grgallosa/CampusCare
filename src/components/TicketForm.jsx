import { useState } from "react";
import { Button } from "./ui/button";
import { Field, Input, Select, Textarea } from "./ui/input";
import { Panel } from "./ui/card";
import { PriorityBadge } from "./Badges";
import { CATS, HOW, IMP, MX, URG, WHO } from "@/lib/data";

const LOCATIONS = ["LAB A", "LAB B", "T308", "T309", "Custom"];

/** Ticket form shown inside the Tier 0 chat. Priority = Impact × Urgency, with the routing tier previewed. */
export default function TicketForm({ draft, tried, onSubmit }) {
  const [f, setF] = useState({
    cat: CATS[0],
    loc: "",
    locCustom: "",
    imp: "2",
    urg: "0",
    subject: draft,
    desc: tried ? "Already tried the AI troubleshooting steps without success." : "",
    att: "",
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const p = MX[+f.imp][+f.urg];
  const ready = f.subject.trim().length > 0;

  return (
    <div className="mt-2 flex flex-col gap-2.5">
      <p className="text-xs text-mu">I couldn’t resolve this one. Check the details and send them to IT support.</p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <Field label="Issue type">
          <Select value={f.cat} onChange={set("cat")}>
            {CATS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </Field>
        <Field label="Location">
          <Select value={f.loc} onChange={set("loc")}>
            <option value="">Select location</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
          {f.loc === "Custom" && (
            <Input
              aria-label="Custom location"
              value={f.locCustom}
              onChange={set("locCustom")}
              placeholder="e.g. Dorm B, Room 212"
            />
          )}
        </Field>
        <Field label="Who is affected?">
          <Select value={f.imp} onChange={set("imp")}>
            {WHO.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="How urgent is it?">
          <Select value={f.urg} onChange={set("urg")}>
            {HOW.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="Subject" required>
        <Input value={f.subject} onChange={set("subject")} />
      </Field>
      <Field label="Description" required>
        <Textarea rows={2} value={f.desc} onChange={set("desc")} />
      </Field>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <Field label="Attachment">
          <Input
            type="file"
            className="py-1 text-xs file:mr-2 file:rounded file:border-0 file:bg-b2 file:px-2 file:py-0.5 file:text-xs file:font-medium file:text-tx"
            onChange={(e) => setF({ ...f, att: e.target.files?.[0]?.name || "" })}
          />
        </Field>
      </div>
      <Panel className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <PriorityBadge p={p} />
          <span className="text-xs text-mu">
            {IMP[+f.imp]} impact × {URG[+f.urg]} urgency · Tier 1 verifies this first
          </span>
        </div>
        <Button
          variant="primary"
          disabled={!ready}
          onClick={() =>
            onSubmit({ ...f, loc: f.loc === "Custom" ? f.locCustom.trim() : f.loc, imp: +f.imp, urg: +f.urg })
          }
        >
          Submit ticket
        </Button>
      </Panel>
    </div>
  );
}
