import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cityLabel, siteConfig } from "@/lib/config";
import { canonicalMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Über uns | GrünWerk Galabau — Meisterbetrieb seit 2003",
  description: `Lernen Sie das Team hinter GrünWerk kennen. Gegründet 2003 in ${cityLabel}, sind wir ein zertifizierter Galabau-Meisterbetrieb mit ${siteConfig.teamSize} Fachkräften und über ${siteConfig.projectsCompleted} abgeschlossenen Projekten.`,
  ...canonicalMetadata("/ueber-uns"),
};

const timeline = [
  { year: "2003", text: "Gründung als Spezialist für Privatgärten" },
  { year: "2008", text: "Erweiterung auf 10 Mitarbeitende" },
  { year: "2012", text: "Anerkennung als Meisterbetrieb" },
  { year: "2016", text: "Ausbau Fahrzeugflotte und Maschinenpark" },
  { year: "2020", text: "Digitalisierung & 3D-Planung im Standard" },
  { year: "2024", text: `Heute: ${siteConfig.teamSize} Mitarbeitende, über ${siteConfig.projectsCompleted} Projekte` },
];

const team = [
  {
    name: "[Vorname Nachname]",
    role: "Geschäftsführer & Gartenbaumeister",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "[Vorname Nachname]",
    role: "Projektleitung & Gartenplanung",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "[Vorname Nachname]",
    role: "Bauleitung & Pflasterarbeiten",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    name: "[Vorname Nachname]",
    role: "Büroleitung & Kundenbetreuung",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      <PageHero
        title="Über GrünWerk Galabau"
        subtitle="Meisterbetrieb mit Herz für Außenräume — seit über zwei Jahrzehnten in NRW."
        image="https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=1600&q=85"
        imageAlt="GrünWerk Team bei der Arbeit im Galabau"
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Über uns" },
        ]}
      />
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16">
        <section className="space-y-6">
          <h2 className="font-serif text-3xl font-semibold">Von der Leidenschaft zum Unternehmen</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              2003 startete GrünWerk mit einem klaren Versprechen: Gärten so zu bauen, wie wir sie
              uns selbst wünschen — solide geplant, sauber umgesetzt und mit Respekt vor Mensch,
              Nachbarschaft und Natur. Aus kleinen Projekten wurde schnell Vertrauen, aus Vertrauen
              wiederkehrende Aufträge und ein Team, das heute komplexe Außenanlagen in {cityLabel}{" "}
              und der Region souverän meistert.
            </p>
            <p>
              Wir haben früh in Planungsqualität investiert: klare Zeichnungen, nachvollziehbare
              Kalkulationen und realistische Zeitpläne. Parallel wuchs unser Maschinenpark — damit
              wir auch größere Flächen effizient und qualitätsstabil bearbeiten können. Heute
              verbinden wir Handwerk mit digitalen Planungswerkzeugen und bleiben dabei
              persönlich: Ihr Projekt hat feste Ansprechpartner.
            </p>
            <p>
              Unser Anspruch ist einfach formuliert, anspruchsvoll umgesetzt: Wir wollen, dass Sie
              stolz sind — jeden Tag, wenn Sie nach Hause kommen. Darum messen wir uns an
              Details: an sauberen Kanten, an belastbaren Schichten, an einer Bepflanzung, die
              nicht nur im ersten Jahr beeindruckt.
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-8 font-serif text-3xl font-semibold">Meilensteine</h2>
          <ol className="grid gap-4 md:grid-cols-2">
            {timeline.map((t) => (
              <li
                key={t.year}
                className="flex gap-4 rounded-xl border border-border/70 bg-card p-4 shadow-sm"
              >
                <span className="font-serif text-2xl font-semibold text-primary">{t.year}</span>
                <p className="text-sm text-muted-foreground">{t.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="mb-8 font-serif text-3xl font-semibold">Die Menschen hinter GrünWerk</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <Card key={m.name} className="overflow-hidden border-border/70 p-0 shadow-sm">
                <div className="relative aspect-square">
                  <Image src={m.image} alt={`Team: ${m.name}`} fill className="object-cover" />
                </div>
                <div className="space-y-1 p-4">
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm text-muted-foreground">{m.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 font-serif text-3xl font-semibold">Zertifizierungen & Mitgliedschaften</h2>
          <div className="flex flex-wrap gap-2">
            {siteConfig.certifications.map((c) => (
              <Badge key={c} variant="secondary" className="px-3 py-1.5 text-sm">
                {c}
              </Badge>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-8 font-serif text-3xl font-semibold">Unsere Werte</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-border/70 p-6">
              <p className="text-2xl" aria-hidden>
                🌱
              </p>
              <h3 className="mt-2 font-semibold">Nachhaltigkeit</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Wir arbeiten mit heimischen Pflanzen, vermeiden Torf wo möglich und setzen auf
                wassersparende Systeme.
              </p>
            </Card>
            <Card className="border-border/70 p-6">
              <p className="text-2xl" aria-hidden>
                🤝
              </p>
              <h3 className="mt-2 font-semibold">Verlässlichkeit</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Ein Wort ist ein Wort. Termine, Preise und Qualitätszusagen halten wir ein.
              </p>
            </Card>
            <Card className="border-border/70 p-6">
              <p className="text-2xl" aria-hidden>
                ❤️
              </p>
              <h3 className="mt-2 font-semibold">Leidenschaft</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Gärten sind keine Baustellen. Sie sind Lebensräume — und wir behandeln sie
                entsprechend.
              </p>
            </Card>
          </div>
        </section>

        <section className="rounded-2xl border border-border/70 bg-muted/30 p-8">
          <h2 className="font-serif text-2xl font-semibold">Fahrzeuge & Ausrüstung</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Eigener Maschinenpark, Spezialfahrzeuge für den Materialtransport und moderne
            Planungssoftware ermöglichen effiziente Abläufe. So bleiben Baustellen organisierter —
            und Ihre Nachbarschaft dankbarer.
          </p>
        </section>

        <section className="text-center">
          <h2 className="font-serif text-3xl font-semibold">Werden Sie Teil unserer Erfolgsgeschichte</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Ob Gartenprojekt oder Karriere — sprechen Sie uns an.
          </p>
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 inline-flex bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            Kontakt aufnehmen
          </Link>
        </section>
      </div>
    </>
  );
}
