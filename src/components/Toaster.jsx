import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useApp } from "@/store";
import { cn } from "@/lib/utils";

/**
 * One toast, kept mounted so it can animate both ways with a retargetable
 * transition. Polite live region: it never steals focus.
 */
export default function Toaster() {
  const { msg } = useApp();
  const [last, setLast] = useState("");

  useEffect(() => {
    if (msg) setLast(msg);
  }, [msg]);

  const open = Boolean(msg);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4 sm:inset-x-auto sm:right-4 sm:justify-end"
    >
      <div
        aria-hidden={!open}
        className={cn(
          "flex max-w-full items-center gap-2 rounded-lg border border-[#3F3F46] bg-[#18181B] px-3.5 py-2.5 text-[13px] font-medium text-[#FAFAFA] shadow-lg",
          "transition-[opacity,transform] duration-200 ease-out",
          open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <Check className="size-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
        <span className="truncate">{last}</span>
      </div>
    </div>
  );
}
