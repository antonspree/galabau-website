import { SectionHeader } from "@/components/ui/section-header";
import { ServiceCard } from "@/components/ui/service-card";
import { homeServiceCards } from "@/lib/services-data";

export function HomeServicesGrid() {
  return (
    <section className="bg-gradient-to-b from-forest-50/60 to-background py-16 md:py-24 dark:from-forest-900/20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          title="Unsere Leistungen für Ihren Traumgarten"
          subtitle="Von der Gartenplanung bis zur regelmäßigen Pflege — wir sind Ihr Komplettanbieter."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeServiceCards.map((s) => (
            <ServiceCard
              key={s.slug}
              href={`/leistungen/${s.slug}`}
              image={s.image}
              icon={s.icon}
              title={s.title}
              description={s.description}
              imageAlt={`${s.title} – Galabau Leistung in Bielefeld und NRW`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
