import Image from "next/image";

import { cn } from "@/lib/utils";

type ManuCoreLogoProps = {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  showText?: boolean;
};

export function ManuCoreLogo({
  className,
  imageClassName,
  textClassName,
  showText = false,
}: ManuCoreLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/manucore-logo.svg"
        alt="ManuCore ERP logo"
        width={168}
        height={48}
        priority
        className={cn("h-12 w-auto", imageClassName)}
      />
      {showText ? (
        <span className={cn("text-sm font-semibold text-slate-900", textClassName)}>
          ManuCore ERP
        </span>
      ) : null}
    </div>
  );
}
