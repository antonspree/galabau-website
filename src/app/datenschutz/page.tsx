import type { Metadata } from "next";
import Link from "next/link";

import { canonicalMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf der Website von GrünWerk Galabau.",
  ...canonicalMetadata("/datenschutz"),
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 prose-headings:font-serif">
      <h1 className="font-serif text-3xl font-semibold">Datenschutzerklärung</h1>
      <p className="mt-4 text-sm text-amber-700 dark:text-amber-400">
        Hinweis: Diese Erklärung ist eine strukturierte Vorlage und ersetzt keine Rechtsberatung.
        Bitte vor Livegang durch eine Rechtsanwaltskanzlei oder datenschutz.org prüfen lassen.
      </p>

      <h2 className="mt-10 text-xl font-semibold">1. Verantwortlicher</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        {siteConfig.legalName}
        <br />
        {siteConfig.address.street}
        <br />
        {siteConfig.address.zip} {siteConfig.address.city}
        <br />
        E-Mail:{" "}
        <a href={`mailto:${siteConfig.email}`} className="text-primary underline">
          {siteConfig.email}
        </a>
      </p>

      <h2 className="mt-10 text-xl font-semibold">2. Erhebung und Verarbeitung personenbezogener Daten</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Personenbezogene Daten werden nur erhoben, soweit dies zur Bereitstellung der Website, zur
        Bearbeitung von Anfragen oder zur Erfüllung gesetzlicher Pflichten erforderlich ist.
      </p>

      <h2 className="mt-10 text-xl font-semibold">3. Kontaktformular & E-Mail-Kontakt</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Wenn Sie uns per Formular oder E-Mail kontaktieren, verarbeiten wir die von Ihnen
        mitgeteilten Daten zur Bearbeitung der Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
        DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
        der Kommunikation).
      </p>

      <h2 className="mt-10 text-xl font-semibold">4. Server-Log-Dateien</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Beim Aufruf dieser Website können technisch notwendige Informationen (z. B. IP-Adresse,
        Datum und Uhrzeit, abgerufene URL) temporär in Server-Logfiles gespeichert werden.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sichere und stabile Bereitstellung der
        Website).
      </p>

      <h2 className="mt-10 text-xl font-semibold">5. Cookies</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Sofern Cookies eingesetzt werden, erfolgt dies — soweit nicht technisch zwingend
        erforderlich — nur auf Grundlage Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO i. V.
        m. TDDDG.
      </p>

      <h2 className="mt-10 text-xl font-semibold">6. Google Fonts (lokal)</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Schriftarten werden über Next.js lokal eingebunden; es findet kein Abruf von Schriftarten
        beim Nutzer-Browser durch Google statt.
      </p>

      <h2 className="mt-10 text-xl font-semibold">7. Google Maps</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Auf der Kontaktseite kann eine Karte von Google eingebunden werden. Dabei können Daten an
        Google übermittelt werden. Nutzen Sie die Karte nur, wenn Sie damit einverstanden sind.
        Weitere Informationen finden Sie in den Datenschutzhinweisen von Google.
      </p>

      <h2 className="mt-10 text-xl font-semibold">8. Ihre Rechte</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung. Außerdem besteht ein Recht
        auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.
      </p>

      <h2 className="mt-10 text-xl font-semibold">9. Beschwerderecht</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, insbesondere in dem
        Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts.
      </p>

      <h2 className="mt-10 text-xl font-semibold">10. Änderungen</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen
        rechtlichen Anforderungen entspricht.
      </p>

      <p className="mt-10 text-sm">
        <Link href="/" className="text-primary underline">
          Zurück zur Startseite
        </Link>
      </p>
    </div>
  );
}
