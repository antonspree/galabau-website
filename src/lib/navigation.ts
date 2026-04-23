export const serviceNavItems = [
  {
    href: "/leistungen/gartenplanung",
    title: "Gartenplanung & Design",
    description: "Konzept, 3D-Visualisierung, Pflanzplan",
  },
  {
    href: "/leistungen/pflasterarbeiten",
    title: "Pflasterarbeiten & Wege",
    description: "Einfahrten, Wege, Naturstein & Klinker",
  },
  {
    href: "/leistungen/terrassenbau",
    title: "Terrassenbau & Sitzplätze",
    description: "Holz, WPC, Naturstein & Beton",
  },
  {
    href: "/leistungen/gartengestaltung",
    title: "Gartengestaltung & Bepflanzung",
    description: "Stauden, Hecken, Bäume & Rasen",
  },
  {
    href: "/leistungen/gartenpflege",
    title: "Gartenpflege & Wartung",
    description: "Pflegeverträge & Saisonbetreuung",
  },
  {
    href: "/leistungen/rasenpflege",
    title: "Rasen & Rollrasen",
    description: "Neuanlage, Vertikutieren, Düngung",
  },
  {
    href: "/leistungen/zaun-sichtschutz",
    title: "Zäune & Sichtschutz",
    description: "Holz, Metall, WPC & Hecken",
  },
  {
    href: "/leistungen/bewaesserung",
    title: "Bewässerungsanlagen",
    description: "Tropf- und Sprinkleranlagen",
  },
  {
    href: "/leistungen/schwimmteich",
    title: "Teiche & Wasserflächen",
    description: "Schwimmteich, Biotop, Bachlauf",
  },
] as const;

export const serviceSlugs = serviceNavItems.map(
  (i) => i.href.replace("/leistungen/", ""),
);
