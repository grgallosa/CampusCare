import { Check } from "lucide-react";
import { LIFECYCLE, LIFE_IDX } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * New → Triaged → Assigned → In Progress → Resolved → Closed.
 * Escalation is a branch, not a stage, so it reads as optional.
 */
export default function Lifecycle({ status }) {
  const ci = LIFE_IDX[status] ?? 2;
  return (
    <ol className="flex items-center overflow-x-auto pb-0.5" aria-label="Ticket lifecycle">
      {LIFECYCLE.map((name, i) => {
        const branch = i === 4;
        const done = i < ci && !branch;
        const current = i === ci;
        return (
          <li key={name} className="flex shrink-0 items-center">
            {i > 0 && (
              <span
                className={cn(
                  "mx-1.5 h-px w-3 shrink-0",
                  i <= ci && !branch ? "bg-ac" : "bg-bd2",
                  branch && "bg-[repeating-linear-gradient(90deg,var(--bd2)_0_3px,transparent_3px_6px)]"
                )}
              />
            )}
            <span
              className={cn(
                "flex items-center gap-1.5 text-xs",
                current ? "font-semibold text-tx" : done ? "text-mu" : "text-mt"
              )}
            >
              <span
                className={cn(
                  "grid size-4 shrink-0 place-items-center rounded-full border",
                  current
                    ? "border-ac bg-ac text-btt"
                    : done
                      ? "border-ac bg-acs text-acx"
                      : "border-bd2 bg-sf"
                )}
              >
                {done ? (
                  <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                ) : (
                  <span className="size-1 rounded-full bg-current" aria-hidden="true" />
                )}
              </span>
              {name}
              {branch && <span className="text-[11px] font-normal text-mt">(if needed)</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
