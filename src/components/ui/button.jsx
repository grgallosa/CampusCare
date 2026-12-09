import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  [
    "inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foc",
    "disabled:pointer-events-none disabled:opacity-45",
    "active:scale-[0.98]",
  ],
  {
    variants: {
      variant: {
        primary: "bg-ac text-btt shadow-sm hover:bg-ach",
        outline: "border border-bd2 bg-sf text-tx shadow-[0_1px_1px_rgba(0,0,0,0.03)] hover:bg-b2",
        ghost: "text-mu hover:bg-b2 hover:text-tx",
        danger: "border border-er bg-ers text-er hover:bg-er hover:text-btt",
        link: "h-auto rounded px-0 text-acx underline-offset-2 hover:underline",
      },
      size: {
        md: "h-8 px-3 text-[13px]",
        sm: "h-7 px-2.5 text-xs",
        icon: "size-8",
        "icon-sm": "size-7",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

export const Button = forwardRef(function Button({ variant, size, className, type = "button", ...p }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonStyles({ variant, size }), variant === "link" && "active:scale-100", className)}
      {...p}
    />
  );
});
