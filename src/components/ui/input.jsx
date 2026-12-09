import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const base = [
  "h-8 w-full rounded-md border border-bd2 bg-sf px-2.5 text-[13px] text-tx",
  "shadow-[0_1px_1px_rgba(0,0,0,0.02)]",
  "transition-[border-color,background-color,box-shadow] duration-150 ease-out",
  "placeholder:text-mt",
  "hover:border-bd2",
  "focus:border-ac focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-foc",
  "disabled:cursor-not-allowed disabled:bg-b2 disabled:text-mu",
  "aria-[invalid=true]:border-er",
].join(" ");

export const Input = forwardRef(function Input({ className, ...p }, ref) {
  return <input ref={ref} className={cn(base, className)} {...p} />;
});

export const Select = forwardRef(function Select({ className, ...p }, ref) {
  return <select ref={ref} className={cn(base, "sel cursor-pointer pr-7", className)} {...p} />;
});

export const Textarea = forwardRef(function Textarea({ className, ...p }, ref) {
  return (
    <textarea ref={ref} className={cn(base, "h-auto min-h-[60px] resize-y py-2 leading-[1.55]", className)} {...p} />
  );
});

export const Field = ({ label, hint, required, children, className }) => (
  <label className={cn("flex min-w-0 flex-col gap-1 text-xs font-medium text-mu", className)}>
    <span>
      {label}
      {required && (
        <span className="ml-0.5 text-er" aria-hidden="true">
          *
        </span>
      )}
      {hint && <span className="ml-1 font-normal text-mt">{hint}</span>}
    </span>
    {children}
  </label>
);
