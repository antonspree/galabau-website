import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/ui/contact-form";
import { cityLabel, siteConfig } from "@/lib/config";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Kontakt & Anfrage | GrünWerk Galabau ${cityLabel}`,
  description: `Nehmen Sie jetzt Kontakt mit GrünWerk Galabau auf. Kostenlose Beratung vor Ort, Festpreisangebote, Antwort innerhalb 24 Stunden. Tel: ${siteConfig.phone}`,
  ...canonicalMetadata("/kontakt"),
};

export default function KontaktPage() {
  const mapsQuery = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.zip} ${siteConfig.address.city}`,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <h1 className="font-serif text-4xl font-semibold tracking-tight">
            Schreiben Sie uns. Wir freuen uns!
          </h1>
          <p className="text-lg text-muted-foreground">
            Sie wünschen eine kostenlose Erstberatung vor Ort? Erzählen Sie uns kurz von Ihrem
            Projekt — wir melden uns innerhalb von 24 Stunden mit den nächsten Schritten.
          </p>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <a
                href={siteConfig.social.google}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                {siteConfig.address.street}
                <br />
                {siteConfig.address.zip} {siteConfig.address.city}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-5 text-primary" aria-hidden />
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="text-xl font-semibold text-foreground hover:text-primary"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 text-primary" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="font-medium text-foreground">Öffnungszeiten</p>
                <p>{siteConfig.hours.weekdays}</p>
                <p>{siteConfig.hours.saturday}</p>
                <p>{siteConfig.hours.sunday}</p>
              </div>
            </li>
          </ul>
          <p className="text-sm font-medium text-primary">
            Sie erhalten eine Antwort innerhalb von 24 Stunden.
          </p>
          <div className="overflow-hidden rounded-xl border border-border/70 shadow-sm">
            <iframe
              title="Karte Standort GrünWerk Galabau"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="aspect-[4/3] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Karte: Mit Klick auf die Karte können Daten an Google übermittelt werden. Details in
            der{" "}
            <Link href="/datenschutz" className="underline">
              Datenschutzerklärung
            </Link>
            .
          </p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm md:p-8">
          <h2 className="font-serif text-xl font-semibold">Kontaktformular</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Pflichtfelder sind gekennzeichnet. Ihre Daten werden nur zur Bearbeitung der Anfrage
            verwendet.
          </p>
          <ContactForm className="mt-6" />
        </div>
      </div>
    </div>
  );
}
