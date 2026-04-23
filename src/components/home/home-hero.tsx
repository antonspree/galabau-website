"use client";

import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, m, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cityLabel, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&q=85"
        alt="Grüner Garten mit Terrasse und Sitzbereich in Nordrhein-Westfalen"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-24 pt-28 md:pb-32 md:pt-32">
        <LazyMotion features={domAnimation} strict>
          <m.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-2xl space-y-6 text-white"
          >
            <m.div variants={item}>
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm md:text-sm">
                🌿 Galabau-Meisterbetrieb seit {siteConfig.founded}
              </span>
            </m.div>
            <m.h1
              variants={item}
              className="font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              Ihr Traumgarten –<br />
              Von Profis geplant
              <br />
              und umgesetzt.
            </m.h1>
            <m.p
              variants={item}
              className="max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              Wir gestalten Außenbereiche, die begeistern. Von der ersten Skizze bis
              zur fertigen Bepflanzung — GrünWerk ist Ihr zuverlässiger Partner für
              Garten- und Landschaftsbau in {cityLabel} und ganz NRW.
            </m.p>
            <m.div variants={item} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/kontakt"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-primary text-primary-foreground hover:bg-primary/90",
                )}
              >
                Kostenlose Beratung anfragen →
              </Link>
              <Link
                href="/projekte"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/60 bg-white/10 text-white hover:bg-white/20",
                )}
              >
                Unsere Projekte ansehen
              </Link>
            </m.div>
            <m.ul
              variants={item}
              className="flex flex-col gap-2 text-sm text-white/90 sm:flex-row sm:flex-wrap sm:gap-6"
            >
              <li className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-emerald-300" aria-hidden />
                Kostenlose Erstberatung
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-emerald-300" aria-hidden />
                Festpreisgarantie
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-emerald-300" aria-hidden />
                5 Jahre Gewährleistung
              </li>
            </m.ul>
          </m.div>
        </LazyMotion>
        <motion.a
          href="#trust"
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs text-white/80"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>Mehr entdecken</span>
          <ChevronDown className="size-5" aria-hidden />
        </motion.a>
      </div>
    </section>
  );
}
