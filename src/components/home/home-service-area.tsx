import Link from "next/link";

import { SectionHeader } from "@/components/ui/section-header";
import { buttonVariants } from "@/components/ui/button";
import { cityLabel, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function HomeServiceArea() {
  return (
    <section className="border-y border-border/60 bg-muted/30 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <SectionHeader
          title="Unser Einsatzgebiet"
          subtitle={`Wir sind für Sie in ${cityLabel} und der gesamten Region tätig.`}
          centered
        />
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2 text-sm text-muted-foreground">
          {siteConfig.serviceAreaExtended.map((place) => (
            <span
              key={place}
              className="rounded-full border border-border/70 bg-background px-3 py-1"
            >
              {place}
            </span>
          ))}
        </div>
        <p className="mt-8 text-muted-foreground">
          Sie kommen aus einer anderen Region? Rufen Sie uns an!
        </p>
        <Link
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          className={cn(buttonVariants({ variant: "default" }), "mt-4 inline-flex bg-primary text-primary-foreground")}
        >
          {siteConfig.phone}
        </Link>
      </div>
    </section>
  );
}
