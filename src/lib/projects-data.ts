export type ProjectCategory =
  | "gartengestaltung"
  | "terrassenbau"
  | "pflasterarbeiten"
  | "gartenpflege"
  | "teiche"
  | "zaeune";

export type Project = {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  description: string;
  city: string;
  year: number;
  image: string;
  gallery: string[];
  excerpt: string;
};

export const projects: Project[] = [
  {
    slug: "familiengarten-bielefeld",
    title: "Moderner Familiengarten Bielefeld",
    categories: ["gartengestaltung", "terrassenbau"],
    description: "Großzügige Terrasse mit Sitzinsel und stufenlosem Übergang in einen pflegeleichten Staudengarten.",
    city: "Bielefeld",
    year: 2024,
    image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=1200&q=80",
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1200&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    ],
    excerpt: "Familienfreundliche Nutzung, robuste Beläge und eine klare Zonenführung.",
  },
  {
    slug: "naturstein-einfahrt",
    title: "Naturstein-Einfahrt mit Bepflanzung",
    categories: ["pflasterarbeiten", "gartengestaltung"],
    description: "Einfahrt in großformatigem Naturstein mit seitlicher Bepflanzung und Entwässerungskonzept.",
    city: "Gütersloh",
    year: 2023,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    ],
    excerpt: "Belastbare Schichten, saubere Kanten und eine ruhige Steinästhetik.",
  },
  {
    slug: "rooftop-terrasse",
    title: "Rooftop-Terrasse Stadthaus",
    categories: ["terrassenbau"],
    description: "WPC-Terrasse auf höhenjustierter Unterkonstruktion mit integrierter Entwässerung.",
    city: "Herford",
    year: 2024,
    image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1200&q=80",
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=1200&q=80",
    ],
    excerpt: "Stadtnah, wetterfest, pflegearm — mit Blick auf maximale Nutzfläche.",
  },
  {
    slug: "cottage-garten",
    title: "Englischer Cottage-Garten",
    categories: ["gartengestaltung"],
    description: "Romantische Staudenführung mit Gehölzrahmen und naturnahem Pflegekonzept.",
    city: "Detmold",
    year: 2022,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=1200&q=80",
    ],
    excerpt: "Blühaspekte über das Jahr, strukturierte Wegeführung und harmonische Farbpalette.",
  },
  {
    slug: "firmengelaende",
    title: "Firmengelände Begrünung",
    categories: ["gartenpflege", "gartengestaltung"],
    description: "Repräsentative Außenanlage mit Pflegekonzept für die Jahreszeiten.",
    city: "Paderborn",
    year: 2023,
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=1200&q=80",
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80",
    ],
    excerpt: "Wenig Aufwand für den Kunden, hohe Präsenz nach außen.",
  },
  {
    slug: "naturpool-schwimmteich",
    title: "Naturpool & Schwimmteich",
    categories: ["teiche"],
    description: "Schwimmteich mit klarer Badewasserzone und üppiger Regenerationszone.",
    city: "Minden",
    year: 2024,
    image: "https://images.unsplash.com/photo-1585547709894-c2ba6b26bd28?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585547709894-c2ba6b26bd28?w=1200&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    ],
    excerpt: "Natürliches Badeerlebnis mit ökologischer Balance und pflegeleichter Technik.",
  },
  {
    slug: "sichtschutz-corten",
    title: "Sichtschutz Cortenstahl",
    categories: ["zaeune"],
    description: "Modulare Corten-Elemente mit integrierter Begrünung und LED-Akzent.",
    city: "Bielefeld",
    year: 2023,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    ],
    excerpt: "Modern, robust und mit warmem Materialcharakter.",
  },
  {
    slug: "hofeinfahrt-klinker",
    title: "Hofeinfahrt Klinker & Raseneinschnitt",
    categories: ["pflasterarbeiten", "gartengestaltung"],
    description: "Klinkerpflaster mit Rasenband und Entwässerungsrinne entlang der Garage.",
    city: "Bad Salzuflen",
    year: 2022,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80",
    ],
    excerpt: "Klassische Optik mit moderner Entwässerung.",
  },
  {
    slug: "dachterrasse-gruen",
    title: "Dachterrasse mit Pflanztrögen",
    categories: ["terrassenbau", "gartengestaltung"],
    description: "Holzterrasse mit begrünten Trögen und Windschutz aus strukturiertem Grün.",
    city: "Gütersloh",
    year: 2024,
    image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1200&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    ],
    excerpt: "Leicht, luftig, urban — mit grünem Rahmen.",
  },
  {
    slug: "bewaesserung-smart",
    title: "Smarte Gartenbewässerung",
    categories: ["gartengestaltung"],
    description: "Mehrkreissystem mit Bodensensor und App-Steuerung für Beet und Rasen.",
    city: "Herford",
    year: 2023,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80",
    ],
    excerpt: "Wassersparend und zuverlässig — besonders in trockenen Sommern.",
  },
  {
    slug: "heckenstruktur",
    title: "Heckenstruktur & Sichtschutz grün",
    categories: ["gartengestaltung", "zaeune"],
    description: "Mehrstufige Heckenführung mit Zugangstor und Pflegeeinteilung.",
    city: "Löhne",
    year: 2022,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=1200&q=80",
    ],
    excerpt: "Natürlicher Sichtschutz mit Jahreszeitencharakter.",
  },
  {
    slug: "rollrasen-sportfamilie",
    title: "Rollrasen für aktive Familie",
    categories: ["gartengestaltung"],
    description: "Neuanlage inklusive Sandbettung und Startdüngung für robuste Nutzung.",
    city: "Bielefeld",
    year: 2024,
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80",
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=1200&q=80",
    ],
    excerpt: "Schnell grün, belastbar und alltagstauglich.",
  },
];

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  gartengestaltung: "Gartengestaltung",
  terrassenbau: "Terrassenbau",
  pflasterarbeiten: "Pflasterarbeiten",
  gartenpflege: "Gartenpflege",
  teiche: "Teiche",
  zaeune: "Zäune",
};

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
