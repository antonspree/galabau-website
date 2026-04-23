import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Persönliche Beratung vor Ort",
    text: "Wir kommen zu Ihnen, verstehen Ihre Wünsche und entwickeln gemeinsam eine maßgeschneiderte Lösung.",
  },
  {
    title: "Meisterbetrieb mit Zertifizierung",
    text: "Als zertifizierter BGL-Fachbetrieb arbeiten wir nach höchsten Qualitätsstandards.",
  },
  {
    title: "Transparente Festpreise",
    text: "Kein Kostenvoranschlag-Chaos: Sie erhalten einen klaren, verbindlichen Preis vor Projektbeginn.",
  },
  {
    title: "Termingenauigkeit",
    text: "Wir halten, was wir versprechen. Ihr Projekt wird pünktlich fertiggestellt.",
  },
  {
    title: "5 Jahre Gewährleistung",
    text: "Auf alle unsere Ausführungsarbeiten gewähren wir 5 Jahre Gewährleistung.",
  },
] as const;

export function HomeUsp() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg md:aspect-[3/4]">
        <Image
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&q=85"
          alt="Garten- und Landschaftsbau Team bei der professionellen Gartenpflege"
          fill
          className="object-cover"
          sizes="(min-width: 768px) 45vw, 100vw"
        />
      </div>
      <div className="space-y-6">
        <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
          Warum GrünWerk Ihr erster Anruf sein sollte
        </h2>
        <p className="text-lg text-muted-foreground">
          Seit {siteConfig.founded} gestalten wir Gärten, die Leben bereichern. Was uns von anderen
          unterscheidet? Wir hören zu. Wir planen sorgfältig. Und wir liefern pünktlich — ohne
          versteckte Kosten.
        </p>
        <ul className="space-y-4">
          {points.map((p) => (
            <li key={p.title} className="flex gap-3">
              <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="size-3.5" aria-hidden />
              </span>
              <div>
                <p className="font-medium text-foreground">{p.title}</p>
                <p className="text-sm text-muted-foreground">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link
          href="/ueber-uns"
          className={cn(buttonVariants({ variant: "default" }), "inline-flex bg-primary text-primary-foreground")}
        >
          Mehr über uns erfahren →
        </Link>
      </div>
    </section>
  );
}
