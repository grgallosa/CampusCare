import { cn } from "@/lib/utils";

/** One page-header pattern: title, one-line purpose, actions on the right. */
export function PageHeader({ title, description, actions, className }) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        <h1>{title}</h1>
        {description && <p className="mt-1 max-w-[72ch] text-mu">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/** Empty states name the situation and offer the next step. */
export function EmptyState({ icon: Icon, title, children, action, className }) {
  return (
    <div className={cn("flex flex-col items-center gap-2 px-4 py-10 text-center", className)}>
      {Icon && (
        <span className="grid size-9 place-items-center rounded-full bg-b2 text-mu">
          <Icon className="size-4" />
        </span>
      )}
      <p className="font-medium">{title}</p>
      {children && <p className="max-w-[46ch] text-pretty text-mu">{children}</p>}
      {action && <div className="mt-1.5">{action}</div>}
    </div>
  );
}
