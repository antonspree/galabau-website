import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  /** Helle Typo auf dunklem Sektionshintergrund */
  inverted?: boolean;
};

export function SectionHeader({
  badge,
  title,
  subtitle,
  centered,
  inverted,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl space-y-3",
        centered && "mx-auto text-center",
      )}
    >
      {badge ? (
        <Badge
          variant="secondary"
          className={cn(
            "rounded-full",
            inverted
              ? "border-white/20 bg-white/10 text-white"
              : "bg-primary/10 text-primary",
          )}
        >
          {badge}
        </Badge>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-semibold tracking-tight md:text-4xl",
          inverted ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "text-base md:text-lg",
            inverted ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
