import { NavLink } from "react-router-dom";
import { Bot, Headset, LifeBuoy, ShieldCheck, Timer, Ticket, UserCog } from "lucide-react";
import { NAV } from "@/lib/data";
import { useApp } from "@/store";
import { cn } from "@/lib/utils";

const ICONS = { Bot, Headset, LifeBuoy, ShieldCheck, Timer, Ticket, UserCog };

/** Role-based sidebar: items a role can't use are hidden, not locked. Drawer on mobile, rail when collapsed. */
export default function Sidebar({ open, collapsed, onClose }) {
  const { role, can } = useApp();
  const items = NAV.filter((n) => n.roles.includes(role) && can(n.f));
  let prev;
  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex w-56 -translate-x-full flex-col overflow-y-auto border-r border-bd bg-sbg",
        "transition-transform duration-300 ease-drawer",
        "lg:sticky lg:top-0 lg:h-screen lg:w-auto lg:translate-x-0 lg:transition-none",
        open && "translate-x-0 shadow-2xl",
        collapsed && "lg:w-14",
      )}
    >
      <div
        className={cn(
          "flex h-[52px] shrink-0 items-center gap-2 border-b border-bd px-4",
          collapsed && "lg:justify-center lg:px-0",
        )}
      >
        <img src="/logo.png" alt="" className="size-6 shrink-0 object-contain" />
        <span className={cn("truncate text-[15px] font-semibold tracking-[-0.01em]", collapsed && "lg:hidden")}>
          CampusCare
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col gap-0.5 p-2", collapsed && "lg:items-center lg:px-1.5")}>
        {items.map((n, i) => {
          const Icon = ICONS[n.icon];
          const head = n.group && n.group !== prev;
          prev = n.group;
          return (
            <div key={n.to} className="contents">
              {head &&
                (collapsed ? (
                  <hr className={cn("my-1.5 hidden w-6 border-bd lg:block", i === 0 && "lg:hidden")} />
                ) : (
                  <h2
                    className={cn(
                      "px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-mt",
                      i === 0 ? "pt-1" : "pt-3",
                    )}
                  >
                    {n.group}
                  </h2>
                ))}
              <NavLink
                to={n.to}
                end={n.to === "/"}
                onClick={onClose}
                title={n.label}
                className={({ isActive }) =>
                  cn(
                    "group flex h-8 items-center gap-2 rounded-md px-2 text-[13px] text-mu",
                    "transition-colors duration-150",
                    "hover:bg-b2 hover:text-tx",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foc",
                    isActive && "bg-acs font-semibold text-acx hover:bg-acs hover:text-acx",
                    collapsed && "lg:w-9 lg:justify-center lg:px-0",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn("size-4 shrink-0", isActive ? "text-acx" : "text-mt group-hover:text-mu")}
                      aria-hidden="true"
                    />
                    <span className={cn("truncate", collapsed && "lg:hidden")}>{n.label}</span>
                  </>
                )}
              </NavLink>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
