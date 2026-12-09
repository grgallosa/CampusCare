import { useEffect, useState } from "react";
import { ChevronDown, Search, SearchX, X } from "lucide-react";
import { Link } from "react-router-dom";
import ChatAssistant from "@/components/ChatAssistant";
import TicketsTable from "@/components/TicketsTable";
import { Section } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/page";
import { CHIPS, TOPICS, WHO_ME } from "@/lib/data";
import { useApp } from "@/store";
import { cn } from "@/lib/utils";

/** Tier 0 Help Center: search → AI chat (ticket form inside) → my tickets → popular topics. */
export default function HelpCenter() {
  const { gq, tickets, role } = useApp();
  const [q, setQ] = useState(gq),
    [cat, setCat] = useState(""),
    [seed, setSeed] = useState(null);
  useEffect(() => setQ(gq), [gq]);

  const list = TOPICS.filter(
    (t) => (!cat || t.chip === cat) && (!q || (t.title + t.body + t.chip).toLowerCase().includes(q.toLowerCase())),
  );
  const mine = tickets.filter((t) => t.who === WHO_ME[role]).slice(0, 4);

  return (
    <>
      <header className="flex flex-col items-center pb-1 pt-4 text-center">
        <h1 className="text-[26px]">How can we help?</h1>
        <p className="mt-1.5 max-w-[58ch] text-pretty text-mu">
          Search the knowledge base, or describe the problem and CampusCare AI will walk you through a fix.
        </p>
        <div className="relative mt-5 w-full max-w-xl">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mt"
            aria-hidden="true"
          />
          <Input
            aria-label="Search guides"
            className="h-11 pl-9 pr-10 text-[15px]"
            placeholder="Search IT solutions and guides…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {q && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQ("")}
              className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded text-mu transition-colors hover:bg-b2 hover:text-tx focus-visible:outline focus-visible:outline-2 focus-visible:outline-foc"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {CHIPS.map((c) => (
            <Button
              key={c}
              size="sm"
              aria-pressed={cat === c}
              className={cn(cat === c && "border-ac bg-acs text-acx hover:bg-acs")}
              onClick={() => setCat(cat === c ? "" : c)}
            >
              {c}
            </Button>
          ))}
        </div>
      </header>

      <ChatAssistant seed={seed} />

      <Section
        title="My tickets"
        action={
          <Link to="/tickets" className="rounded text-acx underline-offset-2 hover:underline">
            View all
          </Link>
        }
      >
        <TicketsTable rows={mine} />
      </Section>

      <Section
        title="Popular topics"
        description={`${list.length} guide${list.length === 1 ? "" : "s"}${cat ? ` in ${cat}` : ""}`}
      >
        {list.map((t) => (
          <details key={t.title} className="group border-b border-bd last:border-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-b2 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foc group-open:font-semibold [&::-webkit-details-marker]:hidden">
              {t.title}
              <ChevronDown
                className="size-4 shrink-0 text-mu transition-transform duration-200 ease-out group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-[72ch] px-4 pb-3 text-mu">{t.body}</p>
          </details>
        ))}
        {!list.length && (
          <EmptyState
            icon={SearchX}
            title="No guide matches that search"
            action={
              <Button size="sm" variant="primary" onClick={() => setSeed({ text: q || "help", n: Date.now() })}>
                Ask CampusCare AI
              </Button>
            }
          >
            Describe the problem instead — the assistant can give you a fix or open a ticket.
          </EmptyState>
        )}
      </Section>
    </>
  );
}
