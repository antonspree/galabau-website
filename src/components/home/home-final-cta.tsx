import Link from "next/link";
import { Clock, ShieldCheck, Sparkles } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function HomeFinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest-700 via-forest-800 to-forest-900 py-20 text-white md:py-28">
      <div className="absolute inset-0 opacity-30 mix-blend-overlay">
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(250,204,21,0.12),transparent_40%)]" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h2 className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
          Bereit für Ihren Traumgarten?
          <br />
          Lassen Sie uns reden.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
          Keine Verpflichtung, kein Stress — nur ein offenes Gespräch über das, was Sie sich
          wünschen. Kostenlose Beratung vor Ort, transparentes Angebot, und ein Team, das
          liefert.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-gold-500 text-forest-900 hover:bg-gold-400",
            )}
          >
            Jetzt kostenlos anfragen
          </Link>
          <Link
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-white/50 bg-transparent text-white hover:bg-white/10",
            )}
          >
            📞 {siteConfig.phone}
          </Link>
        </div>
        <ul className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-white/85 sm:flex-row sm:gap-8">
          <li className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-gold-400" aria-hidden />
            Antwort innerhalb 24h
          </li>
          <li className="flex items-center gap-2">
            <Sparkles className="size-4 shrink-0 text-gold-400" aria-hidden />
            Kostenlos & unverbindlich
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-4 shrink-0 text-gold-400" aria-hidden />
            Keine versteckten Gebühren
          </li>
        </ul>
      </div>
    </section>
  );
}
