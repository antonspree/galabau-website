import type { LucideIcon } from "lucide-react";
import {
  Droplets,
  FileText,
  Flower2,
  Hammer,
  Home,
  Layers,
  Pencil,
  Scissors,
  Shield,
  Sparkles,
  TreePine,
  Waves,
} from "lucide-react";

import { cityLabel } from "@/lib/config";

export type ServiceSlug =
  | "gartenplanung"
  | "pflasterarbeiten"
  | "terrassenbau"
  | "gartengestaltung"
  | "gartenpflege"
  | "rasenpflege"
  | "zaun-sichtschutz"
  | "bewaesserung"
  | "schwimmteich";

export type HomeServiceCard = {
  slug: ServiceSlug;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

export const homeServiceCards: HomeServiceCard[] = [
  {
    slug: "gartenplanung",
    title: "Gartenplanung & Design",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    icon: Pencil,
    description:
      "Jeder Traumgarten beginnt mit einem durchdachten Plan. Unsere Gartendesigner entwickeln für Sie eine individuelle Gartenplanung mit 3D-Visualisierung und Bepflanzungskonzept.",
  },
  {
    slug: "pflasterarbeiten",
    title: "Pflasterarbeiten & Wege",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    icon: Layers,
    description:
      "Hochwertige Pflaster- und Wegearbeiten in Naturstein, Beton oder Klinker. Wir schaffen dauerhafte, ästhetisch ansprechende Oberflächen für Einfahrten, Wege und Plätze.",
  },
  {
    slug: "terrassenbau",
    title: "Terrassenbau & Sitzplätze",
    image:
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=600&q=80",
    icon: Home,
    description:
      "Ihre Terrasse ist Ihr Wohnzimmer im Freien. Wir planen und bauen Terrassen aus Holz, WPC, Naturstein und Beton — maßgeschneidert für Ihr Haus und Ihre Bedürfnisse.",
  },
  {
    slug: "gartengestaltung",
    title: "Gartengestaltung & Bepflanzung",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
    icon: Flower2,
    description:
      "Wir bepflanzen Ihren Garten mit ausgewählten Pflanzen, Stauden, Sträuchern und Bäumen. Unsere Pflanzenkonzepte sind auf Ihren Boden, Ihre Lage und Ihre Pflegepräferenzen abgestimmt.",
  },
  {
    slug: "gartenpflege",
    title: "Gartenpflege & Wartung",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=600&q=80",
    icon: Scissors,
    description:
      "Mit unseren maßgeschneiderten Pflegeverträgen genießen Sie das ganze Jahr über einen gepflegten Garten — ohne eigenen Aufwand. Wir übernehmen Schnitt, Pflege, Düngung und Wintervorbereitung.",
  },
  {
    slug: "rasenpflege",
    title: "Rasen & Rollrasen",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80",
    icon: TreePine,
    description:
      "Sattes Grün von Tag 1: Wir verlegen Rollrasen oder säen Ihren Rasen fachgerecht an. Inklusive Untergrundvorbereitung, Düngung und Bewässerungsberatung.",
  },
  {
    slug: "zaun-sichtschutz",
    title: "Zäune & Sichtschutz",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
    icon: Shield,
    description:
      "Privatsphäre und Ästhetik müssen kein Widerspruch sein. Wir errichten Zäune, Sichtschutzwände und Hecken aus Holz, Metall, WPC oder als lebende Pflanzenwände.",
  },
  {
    slug: "bewaesserung",
    title: "Bewässerungsanlagen",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
    icon: Droplets,
    description:
      "Intelligente Bewässerungssysteme sparen Wasser und halten Ihren Garten auch in Trockenperioden vital. Wir planen und installieren vollautomatische Tropf- und Sprinklersysteme.",
  },
  {
    slug: "schwimmteich",
    title: "Teiche & Wasserflächen",
    image:
      "https://images.unsplash.com/photo-1585547709894-c2ba6b26bd28?w=600&q=80",
    icon: Waves,
    description:
      "Ein Gartenteich bringt Ruhe und Leben in Ihren Außenbereich. Wir planen und bauen Schwimmteiche, Biotope, Fontänen und Bachläufe — ökologisch und pflegeleicht.",
  },
];

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  heroImage: string;
  overviewLong: string;
  scope: string[];
  materials: string;
  usps: { title: string; text: string; icon: LucideIcon }[];
  steps: { title: string; text: string; icon: LucideIcon }[];
  gallery: string[];
  relatedSlugs: ServiceSlug[];
  faqs: { question: string; answer: string }[];
};

function scopeDefault(extra: string[] = []): string[] {
  return [
    "Kostenlose Erstberatung vor Ort in der Region",
    "Detaillierte Bestandsaufnahme und Vermessung",
    "Material- und Ausführungsplanung",
    "Koordination mit Nachunternehmern bei Bedarf",
    "Sauberer Baustellenablauf und Abtransport",
    "Übergabe mit Pflegehinweisen",
    "5 Jahre Gewährleistung auf Ausführung",
    ...extra,
  ];
}

export const servicesBySlug: Record<ServiceSlug, ServiceDetail> = {
  gartenplanung: {
    slug: "gartenplanung",
    title: "Gartenplanung & Design",
    metaTitle: `Gartenplanung & 3D-Design in ${cityLabel} | GrünWerk Galabau`,
    metaDescription: `Individuelle Gartenplanung in ${cityLabel}: Skizzen, Pflanzplan, Materialwahl und 3D-Visualisierung. Jetzt Termin für die Erstberatung sichern.`,
    h1: `Gartenplanung und 3D-Gartendesign in ${cityLabel} und Umgebung`,
    lead: `Ob Neuanlage oder Umbau: Eine fundierte Gartenplanung spart Zeit, Kosten und Ärger. In ${cityLabel} und der Region begleiten wir Sie von der ersten Idee bis zum umsetzungsfertigen Plan — inklusive Bepflanzungskonzept und klarer Prioritäten für Ihr Budget.`,
    heroImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=85",
    overviewLong: `Die Gartenplanung ist das Fundament für ein gelungenes Projekt. Wir analysieren Licht, Boden, Blickbeziehungen und Nutzungswünsche, ordnen Funktionsbereiche sinnvoll und entwickeln ein stimmiges Design, das zu Architektur und Umgebung passt. Dabei verbinden wir ästhetische Ansprüche mit belastbaren technischen Lösungen — von Entwässerung über Beläge bis zur späteren Pflege. So entsteht in ${cityLabel} und NRW ein Plan, den unsere Teams effizient und qualitätsstabil umsetzen können.`,
    scope: scopeDefault([
      "Stilenquete und Moodboard",
      "Entwurf in 2D sowie optional 3D-Visualisierung",
      "Pflanzliste mit Standort- und Bodenbezug",
      "Kostenrahmen und Phasenplan",
    ]),
    materials: `Wir arbeiten mit bewährten CAD- und Visualisierungswerkzeugen und stimmen Materialien mit Ihnen ab — von Naturstein über Holz bis zu robusten Keramik-Oberflächen. Transparente Alternativen mit Preiswirkung helfen, ohne Qualität zu opfern.`,
    usps: [
      {
        title: "Planung mit Bau- und Pflegeblick",
        text: "Wir planen, was sich auch wirtschaftlich pflegen lässt — damit Ihr Garten langfristig Freude macht.",
        icon: Sparkles,
      },
      {
        title: "Festes Vorgehen, klare Entscheidungen",
        text: "Meilensteine und Freigaben halten das Projekt steuerbar — besonders bei größeren Umgestaltungen.",
        icon: FileText,
      },
      {
        title: "Regionale Erfahrung",
        text: `Wir kennen klimatische Randbedingungen und typische Grundstückssituationen in ${cityLabel} und Umgebung.`,
        icon: Home,
      },
    ],
    steps: [
      {
        title: "Vor-Ort-Termin",
        text: "Wir nehmen Ihr Grundstück auf, klären Wünsche und Rahmenbedingungen.",
        icon: Hammer,
      },
      {
        title: "Entwurf & Feinplan",
        text: "Wir liefern den planerischen roten Faden inklusive Material- und Pflanzenkonzept.",
        icon: FileText,
      },
      {
        title: "Angebot & Umsetzung",
        text: "Auf Wunsch übernehmen wir die komplette Realisierung mit festen Ansprechpartnern.",
        icon: Sparkles,
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&q=80",
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=800&q=80",
    ],
    relatedSlugs: ["gartengestaltung", "terrassenbau", "bewaesserung"],
    faqs: [
      {
        question: "Brauche ich für die Planung bereits feste Ideen?",
        answer:
          "Nein. Wir strukturieren gemeinsam Prioritäten und entwickeln Vorschläge — von minimalistisch bis naturnah.",
      },
      {
        question: "Wie lange dauert eine Gartenplanung?",
        answer:
          "Je nach Komplexität typischerweise 2–6 Wochen bis zum umsetzungsfertigen Plan inklusive Feinjustierung.",
      },
      {
        question: "Kann ich den Plan auch selbst umsetzen?",
        answer:
          "Ja. Auf Wunsch liefern wir ausführungsreife Pläne. Viele Kunden beauftragen uns anschließend für die Bauausführung.",
      },
    ],
  },
  pflasterarbeiten: {
    slug: "pflasterarbeiten",
    title: "Pflasterarbeiten & Wege",
    metaTitle: `Pflasterarbeiten & Einfahrt in ${cityLabel} | GrünWerk Galabau`,
    metaDescription: `Pflasterarbeiten in ${cityLabel}: Naturstein, Betonwerkstein und Klinker. Tragfähige Schichten, saubere Entwässerung, langlebige Oberflächen.`,
    h1: `Pflasterarbeiten, Wege und Einfahrten in ${cityLabel}`,
    lead: `Beläge müssen optisch überzeugen und technisch sicher sein. Wir planen Entwässerung, tragfähige Schichtenaufbauten und saubere Kantenführung — für Einfahrten, Höfe und Wege in ${cityLabel} und der Region.`,
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
    overviewLong: `Pflasterarbeiten entscheiden sich im Detail: gefälle Entwässerung, frostbeständige Schichten, saubere Einbindungen an Haus und Garage sowie ästhetische Muster und Farbkontraste. Wir beraten Sie zu Naturstein, Betonwerkstein und Klinker — inklusive realistischer Preisrahmen und Pflegehinweisen. So entstehen langlebige Außenflächen, die auch nach Jahren noch gut aussehen.`,
    scope: scopeDefault([
      "Untergrundsvorbereitung und Verdichtung",
      "Split-/Tragschicht und Bettung",
      "Entwässerungskonzept und Hofablauf",
      "Muster, Farb- und Kantenabstimmung",
      "Einbindung von Licht und Möblierung",
    ]),
    materials: `Naturstein wirkt edel und individuell, Betonwerkstein ist planbar und budgetfreundlich, Klinker punktet mit klassischer Ästhetik. Wir erklären Lebensdauer, Rutschhemmung und Reinigungsaufwand — damit Sie bewusst entscheiden.`,
    usps: [
      {
        title: "Meisterhafte Ausführung",
        text: "Saubere Linien, stabile Kanten, belastbare Aufbauten — ohne Experimente an tragenden Schichten.",
        icon: Hammer,
      },
      {
        title: "Transparente Kalkulation",
        text: "Klare Positionen zu Material, Entsorgung und Aufbau — ohne Überraschungen.",
        icon: FileText,
      },
      {
        title: "Regional verwurzelt",
        text: `Kurze Wege, zuverlässige Teams — ideal für Projekte in ${cityLabel} und Umgebung.`,
        icon: Layers,
      },
    ],
    steps: [
      {
        title: "Analyse & Entwässerung",
        text: "Wir prüfen Gefälle, Anschlüsse und Belastung — und planen den Aufbau.",
        icon: Layers,
      },
      {
        title: "Aufbau & Verlegung",
        text: "Schichten sauber verdichten, Muster exakt setzen, Randabschlüsse professionell.",
        icon: Hammer,
      },
      {
        title: "Übergabe",
        text: "Pflegehinweise und Gewährleistung — damit Sie lange Freude haben.",
        icon: Sparkles,
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    ],
    relatedSlugs: ["terrassenbau", "gartengestaltung", "zaun-sichtschutz"],
    faqs: [
      {
        question: "Naturstein oder Betonpflaster?",
        answer:
          "Naturstein ist oft teurer, wirkt aber sehr individuell. Betonwerkstein ist planbar und in großen Formaten besonders ruhig. Wir empfehlen je nach Stil und Budget.",
      },
      {
        question: "Wie vermeiden wir Pfützen?",
        answer:
          "Durch sauberes Gefälle, durchlässige Schichten und ggf. Rigolen oder Anschluss an die Hofentwässerung.",
      },
    ],
  },
  terrassenbau: {
    slug: "terrassenbau",
    title: "Terrassenbau & Sitzplätze",
    metaTitle: `Terrassenbau in ${cityLabel} | Holz, WPC, Naturstein`,
    metaDescription: `Terrassenbau in ${cityLabel}: Unterkonstruktion, Entwässerung, Aufbau und Pflegehinweise. Jetzt Beratung anfragen.`,
    h1: `Terrassenbau und Sitzplätze in ${cityLabel}`,
    lead: `Eine gute Terrasse verbindet Wohnkomfort mit wetterfester Technik. Wir planen Höhen, Entwässerung und Übergänge zu Rasen und Pflaster — für Holz, WPC, Naturstein oder Beton in ${cityLabel} und NRW.`,
    heroImage:
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1600&q=85",
    overviewLong: `Terrassen sind Hochlastflächen: Unterkonstruktion, Auflager, Wasserführung und rutschhemmende Oberflächen müssen stimmen. Wir kombinieren gestalterische Ruhe mit robusten Details — von der Auskragung bis zur LED-Integration. So entsteht ein Außenraum, der sich sicher anfühlt und optisch zur Architektur passt.`,
    scope: scopeDefault([
      "Statik und Auflagerplanung",
      "Unterkonstruktion witterungsbeständig",
      "Entwässerung und Anschluss ans Gelände",
      "Sitzmauern, Stufen und Geländer optional",
    ]),
    materials: `Holz lebt und braucht Pflege, WPC ist pflegearm, Naturstein ist extrem langlebig. Wir erklären Wärmeentwicklung, Rutschklassen und die richtige Pflege für Ihre Wahl.`,
    usps: [
      { title: "Technik trifft Design", text: "Wir lösen Höhen und Schnitte sauber — ohne Kompromisse bei Stabilität.", icon: Hammer },
      { title: "Festpreisorientierung", text: "Klare Leistungsbeschreibung — damit Sie Planungssicherheit haben.", icon: FileText },
      { title: "Regionale Referenzen", text: `Zahlreiche Terrassen in ${cityLabel} und Umgebung — überzeugen Sie sich in unseren Projekten.`, icon: Home },
    ],
    steps: [
      { title: "Planung", text: "Maße, Material, Übergänge und Entwässerung werden festgelegt.", icon: FileText },
      { title: "Rohbau & Unterbau", text: "Fundament/Platten, Unterkonstruktion, Schutz vor Staunässe.", icon: Layers },
      { title: "Oberfläche & Übergabe", text: "Deck montieren, abschließende Details, Pflegehinweise.", icon: Sparkles },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=800&q=80",
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    relatedSlugs: ["pflasterarbeiten", "bewaesserung", "gartengestaltung"],
    faqs: [
      { question: "Wie pflege ich eine Holzterrasse?", answer: "Regelmäßiges Ölen oder Lasieren, Fugen frei halten, Unterkonstruktion belüftet lassen — wir geben eine klare Pflegeempfehlung passend zur Holzart." },
      { question: "Brauche ich eine Genehmigung?", answer: "Kommt auf Höhe, Überdachung und örtliche Satzungen an. Wir prüfen das in der Planung und unterstützen bei Anträgen." },
    ],
  },
  gartengestaltung: {
    slug: "gartengestaltung",
    title: "Gartengestaltung & Bepflanzung",
    metaTitle: `Gartengestaltung & Bepflanzung in ${cityLabel} | GrünWerk`,
    metaDescription: `Gartengestaltung in ${cityLabel}: Staudenbeete, Hecken, Gehölze und Rasenflächen. Ökologisch durchdacht, pflegefreundlich umgesetzt.`,
    h1: `Gartengestaltung und Bepflanzung in ${cityLabel}`,
    lead: `Pflanzen machen den Charakter eines Gartens aus. Wir setzen auf standortgerechte Arten, durchdachte Schichtung und Jahreszeitenführung — für naturnahe, pflegbare Lösungen in ${cityLabel} und der Region.`,
    heroImage: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&q=85",
    overviewLong: `Gartengestaltung verbindet Bodenvorbereitung, Wurzelraum, Lichtverhältnisse und spätere Pflegeintensität. Wir wählen heimische und robuste Arten, setzen Akzente mit Gehölzen und Stauden und integrieren Rasenflächen dort, wo sie Sinn ergeben. So entsteht ein Garten, der nicht nur fotogen ist, sondern sich im Alltag bewährt.`,
    scope: scopeDefault([
      "Bodenanalyse und Verbesserung",
      "Pflanzkonzept mit Pflanzenliste",
      "Lieferung und pflanzfertige Setzung",
      "Mulch-/Kieszonen optional",
      "Anwachssicherung und Nachkontrolle",
    ]),
    materials: `Wir bevorzugen torfreduzierte Substrate wo möglich und erklären Vor- und Nachteile von Mulch, Rinden und Kiesflächen — immer mit Blick auf Wasserhaushalt und Wildbienen.`,
    usps: [
      { title: "Standort statt Trend", text: "Was wächst, muss passen — wir vermeiden kurzfristige Moden, die scheitern.", icon: Flower2 },
      { title: "Ökologischer Mehrwert", text: "Blühaspekte, Nektarträger und strukturreiche Hecken — auf Wunsch stärker naturorientiert.", icon: TreePine },
      { title: "Saisonale Setzung", text: "Wir pflanzen zum richtigen Zeitpunkt und sichern Wurzelballen professionell.", icon: Sparkles },
    ],
    steps: [
      { title: "Konzept", text: "Stil, Pflegelevel und Budget werden festgezurrt.", icon: FileText },
      { title: "Boden & Setzung", text: "Boden vorbereiten, Pflanzen setzen, Bewässerung in der Eingewöhnung.", icon: Hammer },
      { title: "Feinschliff", text: "Mulchen, Kanten, erste Pflegehinweise.", icon: Flower2 },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=800&q=80",
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&q=80",
    ],
    relatedSlugs: ["gartenplanung", "rasenpflege", "bewaesserung"],
    faqs: [
      { question: "Welche Pflanzen eignen sich für sonnige Lagen?", answer: "Das hängt von Boden und Windschutz ab. Wir empfehlen trockenheitsrobuste Stauden und passende Gehölze — gerne mit Schmetterlingsaspekten." },
    ],
  },
  gartenpflege: {
    slug: "gartenpflege",
    title: "Gartenpflege & Wartung",
    metaTitle: `Gartenpflege & Wartungsverträge in ${cityLabel}`,
    metaDescription: `Gartenpflege in ${cityLabel}: Heckenschnitt, Rasen, Düngung, Winterdienst optional. Pflegeverträge für Privat und Gewerbe.`,
    h1: `Gartenpflege und Wartungsverträge in ${cityLabel}`,
    lead: `Ein schöner Garten bleibt nur schön, wenn er begleitet wird. Wir übernehmen regelmäßige Pflegeeinsätze — zuverlässig, terminiert und mit klaren Leistungsumfängen für ${cityLabel} und Umgebung.`,
    heroImage: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=1600&q=85",
    overviewLong: `Pflege ist mehr als Mähen: Wir stimmen Schnittzeitpunkte, Düngestrategien und Pflanzenschutz auf Ihre Ziele ab — ob repräsentativ, naturnah oder kinderfreundlich. Mit Wartungsverträgen behalten Sie Kosten und Aufwand im Griff, während Ihr Außenbereich dauerhaft gepflegt wirkt.`,
    scope: scopeDefault([
      "Rasenpflege inklusive Kantenschnitt",
      "Hecken- und Strauchschnitt",
      "Beetpflege und Unkrautmanagement",
      "Düngung und Bodenverbesserung",
      "Winterschnitt und Frühjahrsputz",
    ]),
    materials: `Wir setzen auf professionelle Geräte und saubere Entsorgung. Düngemittel wählen wir bedarfsgerecht — gerne mit reduzierten Einsätzen auf Wunsch.`,
    usps: [
      { title: "Verlässliche Termine", text: "Planbare Einsätze statt Zufall — ideal für Gewerbe und repräsentative Objekte.", icon: FileText },
      { title: "Qualifizierte Teams", text: "Sachkundige Schnitte schonen Pflanzen und verlängern Lebensdauer.", icon: Scissors },
      { title: "Transparente Pakete", text: "Leistungsumfang und Intervalle sind klar beschrieben.", icon: Sparkles },
    ],
    steps: [
      { title: "Bestandsaufnahme", text: "Wir bewerten Flächen, Pflanzen und Ziele.", icon: FileText },
      { title: "Angebot", text: "Paket oder individuell — mit klaren Intervallen.", icon: Hammer },
      { title: "Betreuung", text: "Regelmäßige Einsätze und Jahresgespräch.", icon: Scissors },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=800&q=80",
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&q=80",
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    ],
    relatedSlugs: ["rasenpflege", "bewaesserung", "gartengestaltung"],
    faqs: [
      { question: "Wie oft sollte ein Rasen gemäht werden?", answer: "Saisonabhängig, meist wöchentlich im Hauptwuchs — wir passen die Intervalle an Witterung und Nutzung an." },
    ],
  },
  rasenpflege: {
    slug: "rasenpflege",
    title: "Rasen & Rollrasen",
    metaTitle: `Rollrasen & Rasenneuanlage in ${cityLabel} | GrünWerk`,
    metaDescription: `Rollrasen und Rasenneuanlage in ${cityLabel}: Untergrund, Düngung, Bewässerung. Saftig grün — fachgerecht verlegt.`,
    h1: `Rollrasen und Rasenneuanlage in ${cityLabel}`,
    lead: `Saftiges Grün beginnt unter der Oberfläche. Wir bereiten Unterboden, Drainage und Nährstoffe vor — und verlegen Rollrasen oder säen sauber ein, damit der Rasen in ${cityLabel} schnell und dauerhaft überzeugt.`,
    heroImage: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1600&q=85",
    overviewLong: `Rollrasen liefert sofortige Optik, Saat ist budgetfreundlicher. Beides braucht Verdichtungskontrolle, Feinplanum und die richtige Anschlussbewässerung in der Eingewöhnungsphase. Wir kombinieren technische Grundlagen mit späterer Pflege — damit Ihr Rasen nicht nur grün startet, sondern bleibt.`,
    scope: scopeDefault([
      "Altrinden entfernen, Boden fräsen/lockern",
      "Planum und Feinregulierung",
      "Düngergrundlage und Anlaufbewässerung",
      "Rollrasenverlegung oder Einsaat",
      "Nachlauftermin zur Kontrolle",
    ]),
    materials: `Oberbodenverbesserung, Sandanteile gegen Verdichtung und bedarfsgerechte Düngung erklären wir transparent — inklusive Optionen für automatische Bewässerung.`,
    usps: [
      { title: "Saubere Untergrundarbeit", text: "Der Rasen ist so gut wie sein Unterboden — wir nehmen uns Zeit für die Basis.", icon: Layers },
      { title: "Schnelle Nutzbarkeit", text: "Rollrasen: kurze Einwachsphase mit klaren Regeln.", icon: TreePine },
      { title: "Pflegeplan", text: "Wir geben konkrete Intervalle für Düngung und Schnitt.", icon: FileText },
    ],
    steps: [
      { title: "Analyse", text: "Schatten, Nutzung, Boden — passende Rasenart wählen.", icon: FileText },
      { title: "Vorbereitung", text: "Untergrund herstellen, Kanten und Bewässerung klären.", icon: Hammer },
      { title: "Verlegung/Saat", text: "Ausführung und Anlaufbewässerung dokumentieren.", icon: TreePine },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&q=80",
    ],
    relatedSlugs: ["bewaesserung", "gartenpflege", "gartengestaltung"],
    faqs: [
      { question: "Rollrasen oder säen?", answer: "Rollrasen ist schneller sichtbar, Saat günstiger. Wir empfehlen je nach Zeitplan, Budget und Saison." },
    ],
  },
  "zaun-sichtschutz": {
    slug: "zaun-sichtschutz",
    title: "Zäune & Sichtschutz",
    metaTitle: `Zäune & Sichtschutz in ${cityLabel} | GrünWerk Galabau`,
    metaDescription: `Zäune, Sichtschutz und Hecken in ${cityLabel}: Holz, WPC, Metall, Maßanfertigung. Beratung, Aufbau, Gewährleistung.`,
    h1: `Zäune und Sichtschutz in ${cityLabel}`,
    lead: `Sichtschutz schafft Ruhe und strukturiert den Garten. Wir planen Höhen, Fundamente und Torführungen — für Holz, WPC, Metall oder begrünte Lösungen in ${cityLabel} und NRW.`,
    heroImage: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=85",
    overviewLong: `Zäune sind langlebige Investitionen: Pfostenfundamente, korrekte Torführungen und wetterfeste Oberflächen entscheiden über Stabilität. Wir beraten zu Pflege, Geräusch und Optik — und setzen sauber ausgerichtete Linien um, die auch in schwierigen Geländeverläufen überzeugen.`,
    scope: scopeDefault([
      "Aufmaß und Grenzlage prüfen",
      "Pfostenfundamente und Torzarge",
      "Matten, Bretter oder WPC-Systeme",
      "Torantrieb optional (Partnernetzwerk)",
      "Schutzlasur/Pflegehinweise",
    ]),
    materials: `Holz braucht Pflege, WPC ist pflegearm, Metall ist schlank und modern. Wir erklären Lebensdauer, Aufpreis bei Maß und sinnvolle Höhen im Kontext von Satzungen.`,
    usps: [
      { title: "Stabil verbaut", text: "Fundamente und Pfostenabstände nach Last — ohne Kurzschlüsse.", icon: Shield },
      { title: "Individuelle Maße", text: "Auch schwierige Ecklagen werden sauber gelöst.", icon: Hammer },
      { title: "Regionale Umsetzung", text: `Schnelle Teams für ${cityLabel} und Umgebung.`, icon: Home },
    ],
    steps: [
      { title: "Planung", text: "Stil, Höhe, Torführung, Genehmigungslage klären.", icon: FileText },
      { title: "Fundament & Pfosten", text: "Tragfähige Setzung, Ausrichtung, Drenage beachten.", icon: Layers },
      { title: "Aufbau & Schutz", text: "Felder montieren, Oberflächen schützen, übergreifen.", icon: Shield },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    relatedSlugs: ["pflasterarbeiten", "gartengestaltung", "gartenplanung"],
    faqs: [
      { question: "Braucht mein Zaun eine Genehmigung?", answer: "Das hängt von Höhe, Lage und örtlicher Satzung ab. Wir unterstützen bei der Einordnung." },
    ],
  },
  bewaesserung: {
    slug: "bewaesserung",
    title: "Bewässerungsanlagen",
    metaTitle: `Gartenbewässerung & Bewässerungsanlagen in ${cityLabel}`,
    metaDescription: `Bewässerungsanlagen in ${cityLabel}: Planung, Verlegung, Steuerung. Wassersparend und zuverlässig — jetzt beraten lassen.`,
    h1: `Bewässerungsanlagen für Garten und Terrasse in ${cityLabel}`,
    lead: `Trockenphasen werden häufiger — eine durchdachte Bewässerung schützt Pflanzeninvestitionen. Wir planen Kreise, Druck, Filter und Steuerung — für effiziente Tropf- oder Sprinklersysteme in ${cityLabel} und Umgebung.`,
    heroImage: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&q=85",
    overviewLong: `Gute Bewässerung ist unsichtbar, aber komplex: Hydraulik, Magnetventile, Regensensorik und saisonale Programme müssen zusammenpassen. Wir dimensionieren nach Boden, Pflanzengruppen und Wasseranschluss — und dokumentieren Leitungsführungen für spätere Erweiterungen.`,
    scope: scopeDefault([
      "Hydraulikplan und Kreiseinteilung",
      "Verlegung mit Schutz vor Beschädigung",
      "Steuerung/ WLAN optional",
      "Regen-/Bodensensor optional",
      "Einweisung und Winterkonzept",
    ]),
    materials: `Wir setzen auf bewährte Ventil- und Rohrsysteme und erklären Wartungsintervalle — inklusive sinnvoller Gruppenbildung für Beet und Rasen.`,
    usps: [
      { title: "Wassereffizienz", text: "Tropfen statt Verschwenden — wo es technisch sinnvoll ist.", icon: Droplets },
      { title: "Dokumentation", text: "Leitungsplan für spätere Umbauten — wichtig für Gärten, die wachsen.", icon: FileText },
      { title: "Pflege der Anlage", text: "Wir übernehmen auf Wunsch jährliche Checks.", icon: Sparkles },
    ],
    steps: [
      { title: "Planung", text: "Kreise, Anschluss, Leitungswege festlegen.", icon: FileText },
      { title: "Installation", text: "Rohr, Ventilkästen, Bewässerung aktivieren.", icon: Hammer },
      { title: "Programmierung", text: "Saisonale Anpassung und Einweisung.", icon: Droplets },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=800&q=80",
    ],
    relatedSlugs: ["gartengestaltung", "rasenpflege", "schwimmteich"],
    faqs: [
      { question: "Lohnt sich Bewässerung bei kleinem Garten?", answer: "Oft ja, wenn Pflanzinvestitionen hoch sind oder Urlaubszeiten kritisch sind. Wir rechnen transparent." },
    ],
  },
  schwimmteich: {
    slug: "schwimmteich",
    title: "Teiche & Wasserflächen",
    metaTitle: `Schwimmteich & Gartenteich in ${cityLabel} | GrünWerk`,
    metaDescription: `Teiche und Wasserflächen in ${cityLabel}: Schwimmteich, Biotop, Bachlauf. Ökologisch geplant, professionell gebaut.`,
    h1: `Schwimmteich, Biotop und Wasserflächen in ${cityLabel}`,
    lead: `Wasser im Garten schafft Atmosphäre und Biodiversität. Wir planen Filterzonen, technische Trennung (bei Bedarf) und sichere Details — für Schwimmteiche, Biotope und Bachläufe in ${cityLabel} und NRW.`,
    heroImage: "https://images.unsplash.com/photo-1585547709894-c2ba6b26bd28?w=1600&q=85",
    overviewLong: `Wasserbau verlangt Erfahrung in Dichtheit, Pumpenhydraulik und ökologischer Balance. Wir kombinieren gestalterische Ruhe mit belastbaren Systemen — und stimmen Randbefestigungen, Pflanzinseln und Übergänge zu Wegen sauber ab. So entsteht ein Teich, der sicher funktioniert und optisch integriert wirkt.`,
    scope: scopeDefault([
      "Konzept und Zonierung",
      "Erdaushub und Schutz der Baustelle",
      "Dichtung/Technik je nach System",
      "Bepflanzung der Regenerationszone",
      "Inbetriebnahme und Pflegehinweise",
    ]),
    materials: `Folien, Steinmaterial und Pumpen wählen wir nach Budget und Pflegeaufwand — inklusive klarer Erklärung zu Winterbetrieb und Reinigungsintervallen.`,
    usps: [
      { title: "Ökologie & Badespaß", text: "Je nach Ziel: klares Badewasser oder naturnahes Biotop — wir planen differenziert.", icon: Waves },
      { title: "Sichere Technik", text: "Pumpen, Skimmer, Leitungen — dimensioniert und zugänglich gewartet.", icon: Droplets },
      { title: "Gestalterische Integration", text: "Ufer, Steine, Pflanzen — ein harmonisches Bild.", icon: Flower2 },
    ],
    steps: [
      { title: "Planung", text: "Größe, Nutzung, Genehmigungslage, Technikweg.", icon: FileText },
      { title: "Aushub & Dichtung", text: "Professionelle Schichten und Schutz vor Verletzung der Folie.", icon: Layers },
      { title: "Technik & Bepflanzung", text: "Inbetriebnahme, Wasserwerte, Pflanzübergang.", icon: Waves },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1585547709894-c2ba6b26bd28?w=800&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80",
    ],
    relatedSlugs: ["bewaesserung", "gartengestaltung", "gartenplanung"],
    faqs: [
      { question: "Schwimmteich oder klassischer Teich?", answer: "Schwimmteiche haben eine technische Trennung der Schwimmzone; klassische Teiche sind oft naturnäher. Wir beraten nach Aufwand und Wunsch." },
    ],
  },
};

export function getService(slug: string): ServiceDetail | undefined {
  return servicesBySlug[slug as ServiceSlug];
}

export const allServiceSlugs = Object.keys(servicesBySlug) as ServiceSlug[];
