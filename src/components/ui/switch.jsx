import * as S from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export const Switch = ({ className, ...p }) => (
  <S.Root
    className={cn(
      "relative h-[18px] w-[30px] shrink-0 cursor-pointer rounded-full bg-bd2 outline-none",
      "transition-colors duration-200 ease-out",
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foc",
      "disabled:cursor-not-allowed disabled:opacity-45",
      "data-[state=checked]:bg-ac",
      className,
    )}
    {...p}
  >
    <S.Thumb className="block size-3.5 translate-x-0.5 rounded-full bg-white shadow-sm transition-transform duration-200 ease-out data-[state=checked]:translate-x-[14px]" />
  </S.Root>
);
