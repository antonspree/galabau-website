import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { Card } from "@/components/ui/card";
import { cityLabel } from "@/lib/config";
import { canonicalMetadata } from "@/lib/seo";

import { InitiativForm } from "./initiativ-form";

export const metadata: Metadata = {
  title: `Jobs & Karriere | GrünWerk Galabau ${cityLabel}`,
  description:
    "Werde Teil des GrünWerk-Teams! Wir suchen Fachleute für Garten- und Landschaftsbau. Faire Bezahlung, Top-Ausrüstung, familiäres Team.",
  ...canonicalMetadata("/karriere"),
};

const benefits = [
  "Faire, übertarifliche Bezahlung",
  "Moderner Maschinenpark & Firmenfahrzeuge",
  "Regelmäßige Fort- & Weiterbildungen",
  "30 Tage Urlaub",
  "Familiäres Team mit flachen Hierarchien",
  "Klare Karrierepfade (Geselle → Vorarbeiter → Bauleiter)",
];

export default function KarrierePage() {
  return (
    <>
      <PageHero
        title="Werde Teil von GrünWerk"
        subtitle="Wir gestalten Lebensräume im Grünen — und suchen Menschen mit Herz für Qualität."
        image="https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=1600&q=85"
        imageAlt="Team Galabau bei der Arbeit auf der Baustelle"
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Karriere" },
        ]}
      />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        <section>
          <SectionHeader
            title="Warum GrünWerk als Arbeitgeber"
            subtitle="Was Sie bei uns erwarten dürfen — auf einen Blick."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-border/70 bg-card px-4 py-3 text-sm shadow-sm"
              >
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeader title="Offene Stellen" />
          <Accordion multiple={false} className="w-full">
            <AccordionItem value="1">
              <AccordionTrigger>Gärtner / Landschaftsbauer (m/w/d) in Vollzeit</AccordionTrigger>
              <AccordionContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Aufgaben:</strong> Ausführung von Garten- und
                  Landschaftsbauarbeiten, Pflasterarbeiten, Bepflanzungsarbeiten.
                </p>
                <p>
                  <strong className="text-foreground">Anforderungen:</strong> Abgeschlossene
                  Ausbildung als Gärtner oder vergleichbare Qualifikation, Führerschein Klasse B.
                </p>
                <p>
                  <strong className="text-foreground">Wir bieten:</strong> 28.000–36.000 €
                  Jahresgehalt, Urlaubs-/Weihnachtsgeld.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="2">
              <AccordionTrigger>Vorarbeiter Galabau (m/w/d)</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                <strong className="text-foreground">Aufgaben:</strong> Eigenständige Projektleitung
                kleinerer Baustellen, Führung eines 3–5-köpfigen Teams.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="3">
              <AccordionTrigger>Auszubildender Gärtner FR Garten- und Landschaftsbau (m/w/d)</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                <strong className="text-foreground">Ausbildungsbeginn:</strong> September — wir
                vermitteln fundierte Grundlagen und echte Baustellenpraxis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="4">
              <AccordionTrigger>Bürokraft / Kundenbetreuung (m/w/d) Teilzeit</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                <strong className="text-foreground">Aufgaben:</strong> Telefonische und schriftliche
                Kundenbetreuung, Terminkoordination, Angebotsvorbereitung.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <section>
          <Card className="border-border/70 p-6 md:p-8">
            <SectionHeader
              title="Initiativbewerbung"
              subtitle="Kein passendes Profil dabei? Überzeugen Sie uns mit Ihrer Motivation."
            />
            <InitiativForm />
          </Card>
        </section>
      </div>
    </>
  );
}
