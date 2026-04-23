import { CheckSquare, FileText, Hammer, Phone, Star } from "lucide-react";

import { SectionHeader } from "@/components/ui/section-header";
import { ProcessStep } from "@/components/ui/process-step";

const steps = [
  {
    title: "Kontakt & Erstberatung",
    icon: Phone,
    text: "Sie rufen an oder füllen unser Kontaktformular aus. Wir melden uns innerhalb von 24 Stunden und vereinbaren einen kostenlosen Beratungstermin bei Ihnen vor Ort.",
  },
  {
    title: "Planung & Angebot",
    icon: FileText,
    text: "Unsere Gartenplaner vermessen Ihr Gelände und entwickeln ein individuelles Konzept mit 3D-Visualisierung. Sie erhalten einen transparenten Festpreisangebot ohne versteckte Kosten.",
  },
  {
    title: "Genehmigung & Vorbereitung",
    icon: CheckSquare,
    text: "Nach Ihrer Auftragserteilung kümmern wir uns um alle notwendigen Vorbereitungen: Materialbestellung, Terminplanung und ggf. behördliche Genehmigungen.",
  },
  {
    title: "Professionelle Ausführung",
    icon: Hammer,
    text: "Unser erfahrenes Team setzt Ihren Garten fachgerecht und termingenau um. Sie werden täglich über den Fortschritt informiert. Sauberkeit und Respekt vor Ihrem Eigentum sind selbstverständlich.",
  },
  {
    title: "Übergabe & Nachsorge",
    icon: Star,
    text: "Nach der finalen Abnahme erhalten Sie eine vollständige Dokumentation sowie Pflegehinweise. Wir stehen auch nach Projektabschluss für Fragen bereit — inklusive 5 Jahren Gewährleistung.",
  },
] as const;

export function HomeProcess() {
  return (
    <section className="bg-forest-100/50 py-16 dark:bg-forest-900/30 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          title="So einfach wird Ihr Traumgarten Wirklichkeit"
          subtitle="Fünf klare Schritte — transparent begleitet von unserem Team."
        />
        <div className="flex flex-col gap-2 md:flex-row md:gap-0">
          {steps.map((s, i) => (
            <ProcessStep
              key={s.title}
              number={i + 1}
              icon={s.icon}
              title={s.title}
              description={s.text}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
