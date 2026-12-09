import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Send, Sparkles } from "lucide-react";
import { Section, Body, Panel, Stat } from "./ui/card";
import { Button, buttonStyles } from "./ui/button";
import { Input } from "./ui/input";
import { AiBadge, PriorityBadge, StatusBadge } from "./Badges";
import { Sla } from "./Sla";
import TicketForm from "./TicketForm";
import { SOL } from "@/lib/data";
import { useApp } from "@/store";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const SUGGEST = ["I can’t connect to campus Wi-Fi.", "Reset my password", "Printer is offline"];

const bubbleIn = "animate-[rise-in_220ms_var(--ease-out)_both]";

/** Tier 0: give the fix straight away → "Yes, resolved" or "Still not working" → ticket form in the chat. */
export default function ChatAssistant({ seed }) {
  const { createTicket, deflect } = useApp();
  const [chat, setChat] = useState([]),
    [out, setOut] = useState(""),
    [draft, setDraft] = useState(""),
    [done, setDone] = useState(null),
    [text, setText] = useState("");
  const reduce = usePrefersReducedMotion();
  const scrollRef = useRef(null);

  const ask = (t) => {
    const m = SOL.find((x) => x.re.test(t));
    setDone(null);
    setDraft(t.length < 60 ? t : "");
    setChat((c) => [
      ...c,
      { r: "u", t },
      m
        ? { r: "a", steps: m.steps, fix: true, kb: m.kb }
        : { r: "a", t: "I couldn’t find a confident answer for that." },
    ]);
    setOut(m ? "" : "esc");
  };
  useEffect(() => {
    if (seed?.text) ask(seed.text);
  }, [seed]);
  const pick = (label, o) => {
    setChat((c) => [...c, { r: "u", t: label }]);
    setOut(o);
  };
  const send = () => {
    if (text.trim()) {
      ask(text.trim());
      setText("");
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el && typeof el.scrollTo === "function")
      el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [chat, out, done, reduce]);

  return (
    <Section
      title="CampusCare AI"
      description="Answers from the knowledge base, in seconds."
      action={<AiBadge>AI-assisted</AiBadge>}
    >
      <Body className="gap-4">
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          className="flex max-h-[380px] min-h-[200px] flex-col gap-3 overflow-y-auto pr-1"
        >
          <div className="flex max-w-[92%] gap-2">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-acs text-acx">
              <Sparkles className="size-3.5" aria-hidden="true" />
            </span>
            <p className="rounded-lg rounded-tl-sm bg-b2 px-3 py-2">
              Hi! Describe your problem and I’ll help you find a solution.
            </p>
          </div>

          {chat.map((m, i) =>
            m.r === "u" ? (
              <p
                key={i}
                className={cn(bubbleIn, "ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-ac px-3 py-2 text-btt")}
              >
                {m.t}
              </p>
            ) : (
              <div key={i} className={cn(bubbleIn, "flex max-w-[92%] gap-2")}>
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-acs text-acx">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 rounded-lg rounded-tl-sm bg-b2 px-3 py-2">
                  {m.t}
                  {m.steps && (
                    <>
                      <p className="font-medium">Here’s a quick fix:</p>
                      <ol className="ml-4 mt-1 list-decimal space-y-0.5">
                        {m.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                      <p className="mt-2 text-xs text-mu">Source: Knowledge Base · {m.kb}</p>
                      <p className="mt-1.5">Did that fix it?</p>
                    </>
                  )}
                  {m.fix && i === chat.length - 1 && !out && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          pick("Yes, resolved", "ok");
                          deflect();
                        }}
                      >
                        Yes, resolved
                      </Button>
                      <Button size="sm" onClick={() => pick("Still not working", "esc")}>
                        Still not working
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ),
          )}

          {out === "ok" && (
            <Panel className={cn(bubbleIn, "max-w-[92%] bg-oks")}>
              <p className="flex items-center gap-1.5 font-medium text-ok">
                <CheckCircle2 className="size-4" aria-hidden="true" /> Self-service resolved
              </p>
              <p className="mt-0.5 text-xs text-mu">
                Glad that worked — no ticket needed. The deflection is logged for the help desk.
              </p>
            </Panel>
          )}

          {done ? (
            <Panel className={cn(bubbleIn, "max-w-[92%] bg-oks")}>
              <p className="flex items-center gap-1.5 font-medium text-ok">
                <CheckCircle2 className="size-4" aria-hidden="true" /> Ticket created
              </p>
              <p className="mt-0.5 text-xs text-mu">
                <b className="text-tx">{done.id}</b> is with {done.tier} Support.
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                <Stat label="Priority">
                  <PriorityBadge p={done.p} />
                </Stat>
                <Stat label="Status">
                  <StatusBadge s={done.st} />
                </Stat>
                <Stat label="SLA target">
                  <Sla end={done.end} total={done.tot} />
                </Stat>
                <Stat label="Assigned">{done.tier} Support</Stat>
                <Stat label="First response">{["", "15 min", "30 min", "2 hours", "8 hours"][done.p]}</Stat>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to={`/tickets/${done.id}`} className={buttonStyles({ variant: "primary", size: "sm" })}>
                  Track ticket <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Button
                  size="sm"
                  onClick={() => {
                    setDone(null);
                    setOut("esc");
                  }}
                >
                  New ticket
                </Button>
              </div>
            </Panel>
          ) : (
            out === "esc" && (
              <Panel className={cn(bubbleIn, "max-w-[92%]")}>
                <p className="font-medium">Handing this to IT support</p>
                <TicketForm
                  key={draft}
                  draft={draft}
                  tried={chat.length > 0}
                  onSubmit={(f) => setDone(createTicket(f))}
                />
              </Panel>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-mu">Try</span>
          {SUGGEST.map((q) => (
            <Button key={q} size="sm" onClick={() => ask(q)}>
              {q}
            </Button>
          ))}
          <Button
            size="sm"
            onClick={() => {
              setDraft("");
              setDone(null);
              setOut("esc");
            }}
          >
            Create a ticket
          </Button>
        </div>

        <div className="flex gap-2">
          <Input
            aria-label="Ask CampusCare AI"
            placeholder="Ask anything about campus IT…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <Button variant="primary" onClick={send} disabled={!text.trim()} aria-label="Send message">
            <Send className="size-3.5" aria-hidden="true" /> Send
          </Button>
        </div>
      </Body>
    </Section>
  );
}
