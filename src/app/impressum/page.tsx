import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/config";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der GrünWerk Garten- und Landschaftsbau GmbH.",
  ...canonicalMetadata("/impressum"),
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-serif text-3xl font-semibold">Impressum</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Angaben gemäß § 5 TMG (Platzhalter — vor Veröffentlichung vervollständigen):
      </p>
      <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
        <p>
          <strong className="text-foreground">{siteConfig.legalName}</strong>
          <br />
          {siteConfig.address.street}
          <br />
          {siteConfig.address.zip} {siteConfig.address.city}
        </p>
        <p>
          Handelsregister: HRB [NUMMER] | Amtsgericht [STADT]
          <br />
          USt-IdNr.: DE[NUMMER]
        </p>
        <p>
          Vertreten durch: [Geschäftsführer Name]
        </p>
        <p>
          <strong className="text-foreground">Kontakt</strong>
          <br />
          Telefon: {siteConfig.phone}
          <br />
          E-Mail:{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary underline">
            {siteConfig.email}
          </a>
        </p>
        <p>
          <strong className="text-foreground">Berufsbezeichnung</strong>
          <br />
          Garten- und Landschaftsbaumeister
        </p>
        <p>
          <strong className="text-foreground">Zuständige Kammer</strong>
          <br />
          [Handwerkskammer STADT]
        </p>
      </div>
      <p className="mt-10 text-sm">
        <Link href="/" className="text-primary underline">
          Zurück zur Startseite
        </Link>
      </p>
    </div>
  );
}
