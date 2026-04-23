import { Card } from "@/components/ui/card";

type TestimonialCardProps = {
  name: string;
  role?: string;
  rating: number;
  text: string;
  service?: string;
};

export function TestimonialCard({
  name,
  role,
  rating,
  text,
  service,
}: TestimonialCardProps) {
  return (
    <Card className="h-full min-w-[280px] max-w-sm border-border/70 bg-card/95 p-6 shadow-sm md:min-w-[320px]">
      <div className="flex flex-col gap-3">
        <div className="text-amber-400" aria-label={`${rating} von 5 Sternen`}>
          {"★".repeat(rating)}
        </div>
        <p className="text-sm leading-relaxed text-foreground">“{text}”</p>
        <div className="mt-auto space-y-1 border-t border-border/60 pt-3 text-sm">
          <p className="font-medium text-foreground">{name}</p>
          {role ? <p className="text-muted-foreground">{role}</p> : null}
          {service ? (
            <p className="text-xs text-muted-foreground">Leistung: {service}</p>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
