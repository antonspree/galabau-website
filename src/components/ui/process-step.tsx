import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ProcessStepProps = {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
  isLast?: boolean;
};

export function ProcessStep({
  number,
  icon: Icon,
  title,
  description,
  isLast,
}: ProcessStepProps) {
  return (
    <div className="relative flex gap-4 md:flex-1 md:flex-col md:items-start">
      {!isLast ? (
        <div
          className="absolute left-[19px] top-10 hidden h-[calc(100%-2.5rem)] w-px bg-primary/25 md:block md:left-5 md:top-12 md:h-px md:w-[calc(100%-2.5rem)] md:translate-x-full"
          aria-hidden
        />
      ) : null}
      <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground md:size-11">
        {number}
      </div>
      <div className="space-y-2 pb-10 md:pb-0">
        <div className="inline-flex items-center gap-2 text-primary">
          <Icon className="size-5" aria-hidden />
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h3>
        </div>
        <p className={cn("text-sm leading-relaxed text-muted-foreground")}>
          {description}
        </p>
      </div>
    </div>
  );
}
