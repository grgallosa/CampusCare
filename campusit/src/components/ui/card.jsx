import { cn } from "@/lib/utils";

/**
 * Section = the only bordered surface in the app. Anything inside it uses
 * `Panel` (a tint) or plain rhythm — never a second border.
 */
export const Section = ({ title, description, action, children, className }) => (
  <section className={cn("min-w-0 rounded-lg border border-bd bg-sf", className)}>
    {title && (
      <div className="flex items-start justify-between gap-3 border-b border-bd px-4 py-2.5">
        <div className="min-w-0">
          <h3>{title}</h3>
          {description && <p className="mt-0.5 text-xs text-mu">{description}</p>}
        </div>
        {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
      </div>
    )}
    {children}
  </section>
);

export const Body = ({ className, ...p }) => (
  <div className={cn("flex flex-col gap-2.5 px-4 py-3.5", className)} {...p} />
);

/** Inner surface: a tint, no border. The correct container inside a Section. */
export const Panel = ({ className, ...p }) => (
  <div className={cn("rounded-md bg-b2 px-3 py-2.5", className)} {...p} />
);

/** Definition row for key/value data — label above, value below, tabular numerals. */
export const Stat = ({ label, children, className }) => (
  <div className={cn("min-w-0", className)}>
    <div className="text-[11px] font-medium uppercase tracking-[0.05em] text-mu">{label}</div>
    <div className="mt-0.5 truncate font-medium">{children}</div>
  </div>
);
