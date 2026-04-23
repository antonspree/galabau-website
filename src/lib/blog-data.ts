export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  readMinutes: number;
  image: string;
  teaser: string;
  date: string;
  author: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "rasen-fruehjahr",
    title: "Rasen im Frühjahr: So starten Sie perfekt in die Gartensaison",
    category: "Gartenpflege",
    readMinutes: 5,
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=900&q=80",
    teaser:
      "Der Winter ist vorbei — jetzt ist die beste Zeit, um Ihren Rasen fit für das Jahr zu machen. Wir erklären, wann Sie mit dem Mähen beginnen sollten und wie Sie Unkraut vorbeugend behandeln.",
    date: "2025-03-12",
    author: "GrünWerk Redaktion",
    content: [
      "Im Frühjahr entscheidet sich, wie entspannt Ihr Rasenjahr wird. Beginnen Sie mit einer Bestandsaufnahme: kahle Stellen, Moos, Verdichtung? Je nach Befund kombinieren Sie Vertikutieren, Nachsaat und eine angepasste Düngung.",
      "Wichtig ist, nicht zu früh in den Rasen zu gehen, wenn der Boden noch gesättigt ist — sonst entstehen Risse und Verdichtung. Sobald der Rasen wächst, mähen Sie zunächst höher und senken die Schnitthöhe schrittweise.",
      "Ein durchdachtes Frühjahrsprogramm spart später Zeit und hält den Rasen dichter — Unkraut hat weniger Chancen.",
    ],
  },
  {
    slug: "naturstein-vs-betonpflaster",
    title: "Naturstein vs. Betonpflaster: Was ist die bessere Wahl für Ihre Einfahrt?",
    category: "Pflasterarbeiten",
    readMinutes: 7,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
    teaser:
      "Beide Materialien haben ihre Berechtigung. Wir vergleichen Optik, Budget, Rutschhemmung und Pflegeaufwand — damit Sie die passende Entscheidung treffen.",
    date: "2025-02-02",
    author: "GrünWerk Redaktion",
    content: [
      "Naturstein wirkt individuell und hochwertig, ist aber oft teurer und stärker farb- und formatvariabel. Betonwerkstein ist planbar, in großen Formaten sehr ruhig und häufig budgetfreundlicher.",
      "Entscheidend ist auch die Entwässerung und der Schichtenaufbau — ein gutes Fundament macht jedes Material besser.",
    ],
  },
  {
    slug: "terrassenholz-pflege",
    title: "Terrassenholz richtig pflegen: Ölen, Schleifen, Schützen",
    category: "Terrassen",
    readMinutes: 6,
    image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=900&q=80",
    teaser:
      "Holzterrassen brauchen Pflege, sonst wird die Oberfläche rau und grau. Wir zeigen den sinnvollen Rhythmus für Reinigung, Schleifen und Ölen.",
    date: "2025-01-18",
    author: "GrünWerk Redaktion",
    content: [
      "Reinigen Sie grob und trocknen Sie die Fläche. Kleinere Rauheiten lassen sich schleifen, danach sollte die Oberfläche staubfrei sein.",
      "Ölen oder lasieren Sie in zwei dünnen Schichten — das Material bleibt atmungsaktiv und wirkt frisch.",
    ],
  },
  {
    slug: "heimische-pflanzen",
    title: "Heimische Pflanzen: Warum Biene, Schmetterling und Ihr Garten davon profitieren",
    category: "Gartengestaltung",
    readMinutes: 8,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80",
    teaser:
      "Heimische Arten liefern Nektar und Pollen im richtigen Rhythmus. Wir erklären, wie Sie Strukturen schaffen, die Lebensräume stabilisieren.",
    date: "2024-12-05",
    author: "GrünWerk Redaktion",
    content: [
      "Staudeninseln, Gehölzgruppen und Heckenlagen erzeugen Mikroklimata und Schutzräume. Kombinieren Sie Blühzeiten über die Saison.",
      "Weniger Torf, mehr standortgerechte Auswahl — das ist gut für Natur und oft auch für die Pflege.",
    ],
  },
  {
    slug: "bewaesserung-lohnt-sich",
    title: "Bewässerungsanlage: Ab wann lohnt sich die Investition?",
    category: "Bewässerung",
    readMinutes: 5,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80",
    teaser:
      "Eine Bewässerung lohnt sich, wenn Pflanzinvestitionen hoch sind oder Urlaubszeiten kritisch werden. Wir zeigen typische Break-even-Punkte.",
    date: "2024-11-20",
    author: "GrünWerk Redaktion",
    content: [
      "Kleine Gärten profitieren vor allem, wenn viele Container oder empfindliche Neupflanzungen vorhanden sind.",
      "In größeren Gärten amortisiert sich die Anlage oft über gesparte Ausfälle und konstante Qualität.",
    ],
  },
  {
    slug: "sichtschutz-hecke-zaun",
    title: "Sichtschutz im Garten: Hecke, Zaun oder Pflanzenwand?",
    category: "Sichtschutz",
    readMinutes: 6,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=80",
    teaser:
      "Jede Lösung hat Vor- und Nachteile in Pflege, Höhe und Genehmigung. Wir geben eine Entscheidungshilfe.",
    date: "2024-10-08",
    author: "GrünWerk Redaktion",
    content: [
      "Hecken sind naturnah, brauchen aber Schnitt und Zeit bis zur Dichte. Zäune sind sofort wirksam, müssen aber technisch sauber stehen.",
      "Pflanzenwände kombinieren beides — brauchen aber ein tragendes System und Bewässerung in der Etablierungsphase.",
    ],
  },
  {
    slug: "gartenplanung-fehler",
    title: "Gartenplanung: Die 7 häufigsten Fehler beim Gartenbau",
    category: "Gartenplanung",
    readMinutes: 9,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    teaser:
      "Von Drainage über Licht bis zur späteren Pflege: typische Stolperfallen — und wie Sie sie vermeiden.",
    date: "2024-09-15",
    author: "GrünWerk Redaktion",
    content: [
      "Häufig unterschätzt: Entwässerung und Tragfähigkeit unter Belägen. Auch Zonierung wird oft zu spät gedacht.",
      "Ein klarer Plan spart Nachbesserungen — besonders wenn Terrasse, Pflaster und Bepflanzung zusammenkommen.",
    ],
  },
  {
    slug: "herbst-checkliste",
    title: "Herbst im Garten: Checkliste für die Wintervorbereitung",
    category: "Gartenpflege",
    readMinutes: 7,
    image: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=900&q=80",
    teaser:
      "Rasen, Hecken, Bewässerung und Werkzeug: die wichtigsten Punkte vor dem Winter — kompakt zum Abarbeiten.",
    date: "2024-08-30",
    author: "GrünWerk Redaktion",
    content: [
      "Letzter Rasenschnitt moderat, nicht zu kurz. Laub nicht dauerhaft liegen lassen, wo der Rasen fault.",
      "Bewässerung winterfest machen, Wasserhähne entleeren, Geräte reinigen.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
