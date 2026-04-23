export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gruenwerk-galabau.de";

/** Platzhalter für lokale SEO – vor Livegang durch Kundenstadt ersetzen */
export const cityLabel = "Bielefeld";

export const siteConfig = {
  name: "GrünWerk Galabau",
  legalName: "GrünWerk Garten- und Landschaftsbau GmbH",
  tagline: "Ihr Garten. Unsere Leidenschaft.",
  description:
    `Professioneller Garten- und Landschaftsbau in ${cityLabel} und Umgebung. Planung, Anlage und Pflege von Privatgärten, Firmenaußenanlagen und öffentlichen Grünflächen seit über 20 Jahren.`,
  phone: "+49 521 000000",
  email: "info@gruenwerk-galabau.de",
  address: {
    street: "Musterstraße 12",
    zip: "33602",
    city: cityLabel,
    state: "Nordrhein-Westfalen",
    country: "Deutschland",
  },
  hours: {
    weekdays: "Mo–Fr: 07:30 – 17:00 Uhr",
    saturday: "Sa: 08:00 – 13:00 Uhr",
    sunday: "So: geschlossen",
  },
  social: {
    instagram: "https://instagram.com/gruenwerk_galabau",
    facebook: "https://facebook.com/gruenwerkgalabau",
    google: "https://g.page/gruenwerk-galabau",
  },
  serviceArea: [
    "Bielefeld",
    "Gütersloh",
    "Herford",
    "Detmold",
    "Paderborn",
    "Minden",
  ],
  serviceAreaExtended: [
    "Bielefeld",
    "Gütersloh",
    "Herford",
    "Detmold",
    "Paderborn",
    "Minden",
    "Bad Oeynhausen",
    "Bünde",
    "Lübbecke",
    "Espelkamp",
    "Vlotho",
    "Löhne",
    "Kirchlengern",
    "Enger",
    "Rödinghausen",
    "Werther",
  ],
  founded: 2003,
  projectsCompleted: 850,
  yearsExperience: 21,
  teamSize: 18,
  certifications: [
    "Zertifizierter Galabau-Fachbetrieb (BGL)",
    "Meisterbetrieb Garten- und Landschaftsbau",
    "Mitglied im Fachverband Garten-, Landschafts- und Sportplatzbau NRW",
  ],
  seo: {
    title: `GrünWerk Galabau | Garten- und Landschaftsbau ${cityLabel}`,
    description: `Ihr Galabau-Spezialist in ${cityLabel}: Gartenplanung, Pflasterarbeiten, Terrassenbau, Gartengestaltung. Jetzt kostenlos beraten lassen!`,
    keywords: [
      `Galabau ${cityLabel}`,
      `Gartengestaltung ${cityLabel}`,
      `Landschaftsbau ${cityLabel}`,
      `Terrassenbau ${cityLabel}`,
      `Pflasterarbeiten ${cityLabel}`,
      `Gartenplanung ${cityLabel}`,
      `Gartenpflege ${cityLabel}`,
      "Galabau NRW",
    ],
  },
  geo: { latitude: 52.0302, longitude: 8.5325 },
} as const;
