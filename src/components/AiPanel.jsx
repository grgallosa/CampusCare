import { useEffect, useState } from "react";
import { Section, Body, Panel } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/input";
import { AiBadge, Chip, PriorityBadge } from "./Badges";
import { AI, IMP, MX, genericAi, isDone } from "@/lib/data";
import { useApp } from "@/store";

/** AI Agent-Assist (simulated LLM, per-ticket sample output). AI recommends, the agent decides (Accept / Edit / Ignore). */
export default function AiPanel({ t }) {
  const { acceptAi, ignoreAi, rerate, can, mine } = useApp();
  const a = AI[t.id] || genericAi(t);
  const ok = can(4) && mine(t);
  const [edit, setEdit] = useState(false),
    [reply, setReply] = useState(a.rep);
  useEffect(() => {
    setReply(a.rep);
    setEdit(false);
  }, [t.id]); // eslint-disable-line
  const rec = t.rec !== undefined && t.imp !== t.rec;
  const low = a.conf < 70;

  return (
    <Section title="AI Agent-Assist" action={<AiBadge>AI-generated</AiBadge>} className="bg-sbg">
      <Body>
        <Panel className="bg-acs">
          <p className="font-medium text-acx">{a.sug}</p>
        </Panel>

        <div className="flex items-center gap-2 text-xs text-mu">
          <span>Confidence</span>
          <span className="h-1 w-16 shrink-0 overflow-hidden rounded-full bg-b2" aria-hidden="true">
            <span
              className="block h-full origin-left rounded-full bg-ac"
              style={{ transform: `scaleX(${a.conf / 100})` }}
            />
          </span>
          <b className="tabular-nums text-tx">{a.conf}%</b>
          {low && <span className="text-wr">verify manually</span>}
        </div>

        <div className="flex flex-col gap-1 text-xs text-mu">
          <p>
            <span className="text-mt">Article:</span> <span className="text-tx">{a.art}</span>
          </p>
          <p>
            <span className="text-mt">Steps:</span> {a.steps}
          </p>
          <p>
            <span className="text-mt">Similar resolved:</span> {a.sim}
          </p>
        </div>

        <div>
          <b>Recommended: </b>
          {rec ? (
            <>
              raise impact to {IMP[t.rec]} (3 similar tickets in Dorm B today) →{" "}
              <PriorityBadge p={MX[t.rec][t.urg]} short /> routes to Tier 2{" "}
              <Button
                size="sm"
                className="ml-1"
                disabled={!(can(3) && mine(t))}
                onClick={() => rerate(t.id, t.rec, t.urg)}
              >
                Apply
              </Button>
            </>
          ) : (
            <>
              keep <PriorityBadge p={t.p} short /> — escalate only if the criteria below are met
            </>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-mu">Suggested reply</span>
          {edit ? (
            <Textarea rows={4} value={reply} onChange={(e) => setReply(e.target.value)} aria-label="Suggested reply" />
          ) : (
            <Panel className="bg-sf">{reply}</Panel>
          )}
        </div>

        {t.ai === "pending" && !isDone(t) ? (
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="primary"
              disabled={!ok}
              onClick={() => {
                acceptAi(t.id, reply);
                setEdit(false);
              }}
            >
              {edit ? "Send edited" : "Accept"}
            </Button>
            <Button size="sm" disabled={!ok} onClick={() => setEdit(!edit)}>
              {edit ? "Preview" : "Edit"}
            </Button>
            <Button size="sm" variant="ghost" disabled={!ok} onClick={() => ignoreAi(t.id)}>
              Ignore
            </Button>
          </div>
        ) : (
          <div>
            <Chip c={t.ai === "accepted" ? "#16A34A" : "#DC2626"}>Agent {t.ai}</Chip>
          </div>
        )}

        <p className="text-xs text-mt">
          AI can be wrong. Check the article before sending — nothing goes out automatically, and ignored suggestions
          are logged for quality review.
        </p>
      </Body>
    </Section>
  );
}
