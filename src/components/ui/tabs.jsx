import * as T from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = T.Root;
export const TabsContent = T.Content;

export const TabsList = ({ className, ...p }) => (
  <T.List className={cn("flex gap-0.5 overflow-x-auto border-b border-bd px-2", className)} {...p} />
);

export const TabsTrigger = ({ className, ...p }) => (
  <T.Trigger
    className={cn(
      "-mb-px whitespace-nowrap rounded-t border-b-2 border-transparent px-2.5 py-2 font-medium text-mu",
      "transition-colors duration-150 ease-out hover:text-tx",
      "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foc",
      "data-[state=active]:border-ac data-[state=active]:text-tx",
      className,
    )}
    {...p}
  />
);
