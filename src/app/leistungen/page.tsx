import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { ServiceCard } from "@/components/ui/service-card";
import { buttonVariants } from "@/components/ui/button";
import { cityLabel } from "@/lib/config";
import { homeServiceCards } from "@/lib/services-data";
import { canonicalMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Leistungen | Galabau ${cityLabel}`,
  description: `Alle Leistungen von GrünWerk Galabau: Gartenplanung, Pflasterarbeiten, Terrassenbau, Gartengestaltung, Gartenpflege, Rollrasen, Zäune, Bewässerung und Teiche in ${cityLabel}.`,
  ...canonicalMetadata("/leistungen"),
};

const longDescriptions: Record<string, string> = {
  gartenplanung:
    "Von der ersten Idee bis zum umsetzungsfertigen Plan begleiten wir Sie mit Skizzen, detaillierten Plänen und optionaler 3D-Visualisierung. Dabei berücksichtigen wir Lichtführung, Bodenverhältnisse, Nutzungszonen und Ihr Budget — damit der spätere Garten nicht nur schön aussieht, sondern sich auch wirtschaftlich pflegen lässt. Besonders in der Region um Bielefeld kennen wir typische Grundstückssituationen und können frühzeitig sinnvolle Standards vorschlagen.",
  pflasterarbeiten:
    "Beläge prägen den ersten Eindruck Ihrer Immobilie. Wir setzen Einfahrten, Höfe und Wege in Naturstein, Betonwerkstein oder Klinker um — inklusive professioneller Entwässerung und frostbeständiger Schichten. So entstehen langlebige Oberflächen, die auch nach Jahren noch ruhig und sicher wirken. Auf Wunsch kombinieren wir Pflaster mit Sichtschutz und Bepflanzung zu einem stimmigen Gesamtbild.",
  terrassenbau:
    "Ihre Terrasse wird zum Lieblingsort — wenn Unterkonstruktion, Material und Übergänge stimmen. Wir realisieren Holz-, WPC- und Steinlösungen mit sauberer Höhenführung, Entwässerung und optionalen Sitzmauern oder Stufen. Dabei achten wir auf rutschhemmende Oberflächen und eine ruhige Linienführung, die zur Architektur passt.",
  gartengestaltung:
    "Mit der richtigen Pflanzenauswahl entsteht Charakter: Staudenbeete, Gehölzstrukturen, Rasenflächen und Akzentflächen aus Kies oder Splitt. Wir planen standortgerecht und erklären Pflegeaufwand transparent — ideal für Familien, Naturliebende und repräsentative Eingänge. Unser Ziel: ein Garten, der in jeder Jahreszeit eine schöne Figur macht.",
  gartenpflege:
    "Pflege ist Verlässlichkeit: Wir übernehmen Heckenschnitt, Rasenprogramme, Beetpflege und saisonale Maßnahmen — als Einzelauftrag oder im Wartungsvertrag. Für Firmenkunden bieten wir klare Intervalle und dokumentierte Einsätze. So bleibt Ihr Außenauftritt professionell, ohne dass Sie Zeit verlieren.",
  rasenpflege:
    "Ob Rollrasen für den schnellen Effekt oder Neuesaat für das Budget: Wir bereiten den Unterboden professionell vor und begleiten die Eingewöhnungsphase mit Bewässerungs- und Düngeempfehlungen. Besonders bei stark genutzten Flächen achten wir auf belastbare Sorten und saubere Kantenführung.",
  "zaun-sichtschutz":
    "Sichtschutz schafft Ruhe — mit Holz, WPC, Metall oder begrünten Varianten. Wir achten auf stabile Fundamente, saubere Pfostenlinien und ästhetische Torführungen. Auf Wunsch integrieren wir LED oder kombinieren mit Pflanzungen für weiche Übergänge.",
  bewaesserung:
    "Eine gute Bewässerung schützt Ihre Pflanzeninvestition und spart Wasser, wenn Kreise und Sensoren stimmen. Wir planen Tropf- und Sprinklerlösungen, dokumentieren Leitungsführungen und schulen Sie in der Bedienung — inklusive Winterkonzept.",
  schwimmteich:
    "Wasserflächen bringen Atmosphäre und Leben in den Garten. Wir planen Schwimmteiche, Biotope und Bachläufe technisch sauber und gestalterisch ruhig — mit Blick auf Dichtheit, Pumpentechnik und spätere Pflege. So genießen Sie Ihr Wasserfeature entspannt.",
};

export default function LeistungenPage() {
  return (
    <>
      <PageHero
        title={`Leistungen für Garten und Landschaftsbau in ${cityLabel}`}
        subtitle="Komplettservice von der Planung bis zur Pflege — aus einer Hand, mit Meisterqualität."
        image="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&q=85"
        imageAlt="Gartenlandschaft mit Terrasse und Bepflanzung als Galabau-Leistung"
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Leistungen" },
        ]}
      />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 md:py-20">
        <section>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Unser Leistungsspektrum deckt den kompletten Lebenszyklus Ihres Außenbereichs ab: von
            der ersten Beratung über Planung und Bau bis zur nachhaltigen Pflege. In {cityLabel}{" "}
            und der Region NRW kombinieren wir handwerkliche Präzision mit moderner Planung —
            damit Sie jederzeit wissen, was als Nächstes passiert und welche Qualität Sie erwarten
            dürfen. Ob Privatgarten, Firmenaußenanlage oder Teilmaßnahmen wie eine neue Terrasse:
            Wir skalieren Teams und Maschinen passend zu Ihrem Projekt und halten feste
            Ansprechpartner bereit.
          </p>
        </section>

        <section>
          <SectionHeader
            title="Unsere Kernleistungen im Überblick"
            subtitle="Ausführliche Informationen, Referenzbilder und FAQs finden Sie auf den jeweiligen Unterseiten."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeServiceCards.map((s) => (
              <ServiceCard
                key={s.slug}
                href={`/leistungen/${s.slug}`}
                image={s.image}
                icon={s.icon}
                title={s.title}
                description={`${longDescriptions[s.slug] ?? s.description}`}
                imageAlt={`${s.title} – Galabau in ${cityLabel}`}
              />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border/70 bg-card p-8 shadow-sm md:p-10">
          <h2 className="font-serif text-2xl font-semibold tracking-tight md:text-3xl">
            Maßgeschneiderte Lösungen statt Standard
          </h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Viele Projekte verbinden mehrere Disziplinen — etwa Terrasse mit Pflaster, Pflanzung
            mit Bewässerung oder Teich mit Sichtschutz. Wir planen Schnittstellen frühzeitig und
            koordinieren Gewerke, damit keine Informationen verloren gehen. So bleiben Termine
            stabil und das Ergebnis wirkt wie aus einem Guss.
          </p>
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ size: "default" }),
              "mt-6 inline-flex bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            Unverbindlich anfragen
          </Link>
        </section>
      </div>
    </>
  );
}
