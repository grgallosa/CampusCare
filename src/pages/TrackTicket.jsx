import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, LifeBuoy, Send } from "lucide-react";
import { Section, Body, Panel, Stat } from "@/components/ui/card";
import { Button, buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PriorityBadge, StatusBadge } from "@/components/Badges";
import { Sla } from "@/components/Sla";
import { PageHeader, EmptyState } from "@/components/ui/page";
import { isDone } from "@/lib/data";
import { U, useApp } from "@/store";
import { cn } from "@/lib/utils";

const STEPS = ["Submitted", "Assigned", "In Progress", "Resolved", "Closed"];
const initials = (n) =>
  n
    .replace(/^(Prof\.|Dr\.)\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/** Student-facing tracking: status timeline, team, SLA, conversation and reply. */
export default function TrackTicket() {
  const { id } = useParams();
  const { tickets, studentReply, closeTicket, reopen } = useApp();
  const [text, setText] = useState("");
  const t = tickets.find((x) => x.id === id);

  if (!t) {
    return (
      <>
        <PageHeader title="Ticket not found" />
        <Section>
          <EmptyState
            icon={LifeBuoy}
            title="That ticket isn’t here"
            action={
              <Link to="/tickets" className={buttonStyles({ size: "sm" })}>
                Back to my tickets
              </Link>
            }
          >
            The link may be out of date. Your open tickets are listed under My tickets.
          </EmptyState>
        </Section>
      </>
    );
  }

  const last = t.msgs.length ? t.msgs[t.msgs.length - 1][2] : "We’ve received your ticket.";
  const send = () => {
    if (text.trim()) {
      studentReply(t.id, text.trim());
      setText("");
    }
  };
  const thread = [
    { who: t.who, at: t.act[0]?.[0] || "", text: t.desc },
    ...t.msgs.map(([who, at, body]) => ({ who, at, text: body })),
  ];

  return (
    <>
      <PageHeader
        title={t.issue}
        description={`${t.id} · ${t.tier} Support`}
        actions={
          <>
            <PriorityBadge p={t.p} />
            <StatusBadge s={t.st} />
          </>
        }
      />

      <Section
        title="Progress"
        action={
          <span className="text-xs text-mu">
            SLA{" "}
            {isDone(t) ? (
              t.done && t.done > t.end ? (
                <b className="text-er">missed</b>
              ) : (
                <b className="text-ok">met</b>
              )
            ) : (
              <Sla end={t.end} total={t.tot} />
            )}
          </span>
        }
      >
        <Body className="gap-4">
          {t.st === "Resolved" && (
            <Panel className="flex flex-wrap items-center justify-between gap-3 bg-oks">
              <span className="text-ok">Support marked this resolved. Is it fixed?</span>
              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={() => closeTicket(t.id)}>
                  Yes, close ticket
                </Button>
                <Button size="sm" onClick={() => reopen(t.id)}>
                  No, reopen
                </Button>
              </div>
            </Panel>
          )}
          <ol className="flex items-center overflow-x-auto pb-0.5" aria-label="Ticket status">
            {STEPS.map((s, i) => (
              <li key={s} className="flex shrink-0 items-center">
                {i > 0 && <span className={cn("mx-1.5 h-px w-6", i <= t.step ? "bg-ac" : "bg-bd2")} />}
                <span
                  className={cn(
                    "flex items-center gap-1.5 text-xs",
                    i === t.step ? "font-semibold text-tx" : i < t.step ? "text-mu" : "text-mt",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-4 shrink-0 place-items-center rounded-full border",
                      i === t.step
                        ? "border-ac bg-ac text-btt"
                        : i < t.step
                          ? "border-ac bg-acs text-acx"
                          : "border-bd2 bg-sf",
                    )}
                  >
                    {i < t.step ? (
                      <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                    ) : (
                      <span className="size-1 rounded-full bg-current" aria-hidden="true" />
                    )}
                  </span>
                  {s}
                </span>
              </li>
            ))}
          </ol>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-bd pt-3 sm:grid-cols-4">
            <Stat label="Status">{t.st}</Stat>
            <Stat label="Team">{t.tier} Support</Stat>
            <Stat label="Priority">
              <PriorityBadge p={t.p} short />
            </Stat>
            <Stat label="Latest update">
              <span className="block truncate">{last}</span>
            </Stat>
          </div>
        </Body>
      </Section>

      <Section title="Conversation">
        <Body className="gap-3">
          {t.dev && <p className="text-xs text-mu">Device: {t.dev}</p>}
          {t.att && <p className="text-xs text-mu">Attachment: {t.att}</p>}
          <div className="flex flex-col gap-3">
            {thread.map((m, i) => {
              const own = m.who === U.s[0] || m.who === t.who;
              return (
                <div key={i} className={cn("flex gap-2", own && "flex-row-reverse")}>
                  <span
                    className={cn(
                      "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold",
                      own ? "bg-ac text-btt" : "bg-b2 text-mu",
                    )}
                    aria-hidden="true"
                  >
                    {initials(m.who)}
                  </span>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-lg px-3 py-2",
                      own ? "rounded-tr-sm bg-ac text-btt" : "rounded-tl-sm bg-b2",
                    )}
                  >
                    <div className={cn("text-[11px]", own ? "text-white/75" : "text-mu")}>
                      {m.who} · {m.at}
                    </div>
                    <p className="mt-0.5 text-pretty">{m.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex gap-2 border-t border-bd pt-3">
            <Input
              aria-label="Reply to support"
              placeholder="Reply to support…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <Button variant="primary" onClick={send} disabled={!text.trim()}>
              <Send className="size-3.5" aria-hidden="true" /> Send
            </Button>
          </div>
        </Body>
      </Section>
    </>
  );
}
