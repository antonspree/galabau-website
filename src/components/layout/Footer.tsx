import Link from "next/link";
import { Images, Leaf, Mail, MapPin, Phone, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/config";
import { serviceNavItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const companyLinks = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/projekte", label: "Projekte" },
  { href: "/blog", label: "Blog" },
  { href: "/karriere", label: "Karriere" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-stone-50 text-foreground dark:bg-stone-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
              <Leaf className="size-5" aria-hidden />
            </span>
            <span className="font-serif text-xl font-semibold">{siteConfig.name}</span>
          </Link>
          <p className="text-sm text-muted-foreground">{siteConfig.tagline}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="flex gap-3">
            <a
              href={siteConfig.social.instagram}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background hover:bg-muted"
              aria-label="Instagram"
            >
              <Images className="size-4" />
            </a>
            <a
              href={siteConfig.social.facebook}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background hover:bg-muted"
              aria-label="Facebook"
            >
              <Users className="size-4" />
            </a>
            <a
              href={siteConfig.social.google}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background hover:bg-muted"
              aria-label="Google Maps"
            >
              <MapPin className="size-4" />
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            {siteConfig.certifications.map((c) => (
              <Badge key={c} variant="secondary" className="text-xs font-normal">
                {c}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">Leistungen</h3>
          <ul className="space-y-2 text-sm">
            {serviceNavItems.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-muted-foreground hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/leistungen"
                className="font-medium text-primary hover:underline"
              >
                Alle Leistungen
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">Unternehmen</h3>
          <ul className="space-y-2 text-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-lg font-semibold">Kontakt</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <a
                href={siteConfig.social.google}
                className="hover:text-primary"
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.address.street}
                <br />
                {siteConfig.address.zip} {siteConfig.address.city}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" aria-hidden />
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="font-medium text-foreground hover:text-primary"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <p className="font-medium text-foreground">Öffnungszeiten</p>
              <p>{siteConfig.hours.weekdays}</p>
              <p>{siteConfig.hours.saturday}</p>
              <p>{siteConfig.hours.sunday}</p>
            </li>
          </ul>
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ size: "default" }),
              "inline-flex w-full justify-center bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            Jetzt anfragen
          </Link>
        </div>
      </div>

      <Separator />

      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {year} GrünWerk Galabau GmbH</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/impressum" className="hover:text-foreground">
            Impressum
          </Link>
          <span aria-hidden>·</span>
          <Link href="/datenschutz" className="hover:text-foreground">
            Datenschutz
          </Link>
          <span aria-hidden>·</span>
          <a href="/sitemap.xml" className="hover:text-foreground">
            Sitemap
          </a>
        </div>
        <p className="md:text-right">Made with ❤️ in Bielefeld</p>
      </div>
    </footer>
  );
}
