import { cn } from "@/lib/utils";

/** Compact stat strip — four numbers, hairline separators, tabular figures. */
export const Metrics = ({ items, className }) => (
  <div className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-bd bg-bd sm:grid-cols-4", className)}>
    {items.map(([label, value, hint]) => (
      <div key={label} className="min-w-0 bg-sf px-4 py-3">
        <div className="text-[11px] font-medium uppercase tracking-[0.05em] text-mu">{label}</div>
        <div className="mt-1 text-xl font-semibold tabular-nums leading-none tracking-[-0.01em]">{value}</div>
        {hint && <div className="mt-1 truncate text-xs text-mu">{hint}</div>}
      </div>
    ))}
  </div>
);

export const BarList = ({ rows, className }) => {
  const max = Math.max(...rows.map((r) => r[1]), 1);
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {rows.map(([label, n, display]) => (
        <div key={label} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-mu">{label}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-b2">
            <div
              className="h-full origin-left rounded-full bg-ac"
              style={{ transform: `scaleX(${n / max})` }}
            />
          </div>
          <b className="w-9 shrink-0 text-right tabular-nums">{display ?? n}</b>
        </div>
      ))}
    </div>
  );
};
