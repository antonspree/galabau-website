import { StatCard } from "@/components/ui/stat-card";
import { siteConfig } from "@/lib/config";

export function HomeTrustBar() {
  return (
    <section
      id="trust"
      className="border-y border-border/60 bg-muted/40 py-10 dark:bg-muted/20"
    >
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<span aria-hidden>🏆</span>}
          value={siteConfig.projectsCompleted}
          suffix="+"
          label="Abgeschlossene Projekte"
        />
        <StatCard
          icon={<span aria-hidden>👷</span>}
          value={siteConfig.yearsExperience}
          suffix=" Jahre"
          label="Erfahrung im Galabau"
        />
        <StatCard
          icon={<span aria-hidden>⭐</span>}
          value={4.9}
          decimals={1}
          suffix="/5"
          label="Kundenzufriedenheit"
        />
        <StatCard
          icon={<span aria-hidden>🌍</span>}
          value={siteConfig.serviceArea.length}
          label="Städte & Regionen"
        />
      </div>
    </section>
  );
}
