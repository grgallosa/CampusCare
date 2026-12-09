import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";

export const Dialog = D.Root;
export const DialogClose = D.Close;

export const DialogContent = ({ title, description, children, footer }) => (
  <D.Portal>
    <D.Overlay className="anim-overlay fixed inset-0 z-40 bg-[#09090B]/55 backdrop-blur-[2px]" />
    <D.Content className="anim-dialog fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-bd bg-sf p-5 shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <D.Title className="text-[15px] font-semibold tracking-[-0.01em]">{title}</D.Title>
          <D.Description className={description ? "mt-1 text-pretty text-mu" : "sr-only"}>
            {description || title}
          </D.Description>
        </div>
        <D.Close
          aria-label="Close dialog"
          className="-mr-1 -mt-1 grid size-7 shrink-0 place-items-center rounded-md text-mu transition-colors duration-150 hover:bg-b2 hover:text-tx focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foc"
        >
          <X className="size-4" />
        </D.Close>
      </div>
      {children}
      {footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
    </D.Content>
  </D.Portal>
);
