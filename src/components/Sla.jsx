import { useNow } from "@/lib/hooks";
import { M, H } from "@/lib/data";
import { cn } from "@/lib/utils";

const p2 = (n) => String(n).padStart(2, "0");

/** h:mm:ss for detail views, "4h 12m" for tables. */
export const fmt = (d, long) => {
  const h = Math.floor(d / H),
    m = Math.floor((d % H) / M),
    s = Math.floor((d % M) / 1e3);
  return long ? `${p2(h)}:${p2(m)}:${p2(s)}` : h ? `${h}h ${p2(m)}m` : `${m}m`;
};

/** At risk = under 25% of the target time left (overdue is counted separately as Breached). */
export const isRisk = (end, total, now = Date.now()) => {
  const d = end - now;
  return d >= 0 && d < (total ? total * 0.25 : 30 * M);
};

export const health = (end, total) => (end < Date.now() ? "Breached" : isRisk(end, total) ? "At Risk" : "Healthy");

/** Live countdown. Tabular numerals keep the digits from jittering every tick. */
export function Sla({ end, total, long }) {
  const now = useNow(),
    d = end - now,
    over = d < 0,
    risk = isRisk(end, total, now);
  return (
    <b
      className={cn(
        "font-semibold tabular-nums",
        over ? "text-er" : risk ? "text-wr" : "text-tx",
        long && "text-[15px]",
      )}
    >
      {over ? "Overdue" : (risk ? "▲ " : "") + fmt(d, long)}
    </b>
  );
}

/** Progress uses a composited transform, not a width transition — it ticks every second. */
export function SlaBar({ end, total, className }) {
  const now = useNow(),
    d = end - now,
    f = Math.max(0, Math.min(1, d / total));
  const tone = d < 0 ? "bg-er" : isRisk(end, total, now) ? "bg-wr" : "bg-ok";
  return (
    <div className={cn("h-1.5 min-w-12 overflow-hidden rounded-full bg-b2", className)} aria-hidden="true">
      <div
        className={cn("h-full origin-left rounded-full transition-[background-color] duration-300", tone)}
        style={{ transform: `scaleX(${f})` }}
      />
    </div>
  );
}

export function Health({ end, total }) {
  useNow();
  const h = health(end, total);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium",
        h === "Breached" ? "text-er" : h === "At Risk" ? "text-wr" : "text-ok",
      )}
    >
      <i className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      {h}
    </span>
  );
}
