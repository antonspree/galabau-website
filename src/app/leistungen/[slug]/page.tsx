import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { ServiceCard } from "@/components/ui/service-card";
import { ContactForm } from "@/components/ui/contact-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { cityLabel, siteConfig } from "@/lib/config";
import { allServiceSlugs, getService, homeServiceCards } from "@/lib/services-data";
import { absoluteUrl, canonicalMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allServiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    ...canonicalMetadata(`/leistungen/${slug}`),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = s.relatedSlugs
    .map((rs) => homeServiceCards.find((c) => c.slug === rs))
    .filter(Boolean) as typeof homeServiceCards;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    provider: { "@type": "LocalBusiness", name: siteConfig.legalName },
    areaServed: { "@type": "City", name: cityLabel },
    description: s.lead,
    url: absoluteUrl(`/leistungen/${slug}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHero
        title={s.h1}
        subtitle={s.lead}
        image={s.heroImage}
        imageAlt={`${s.title} – Galabau ${cityLabel}`}
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Leistungen", href: "/leistungen" },
          { label: s.title },
        ]}
      />

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 md:py-20">
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold">Was wir bieten</h2>
          <p className="max-w-3xl text-muted-foreground leading-relaxed">
            {s.overviewLong}
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold">Leistungsumfang</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {s.scope.map((line) => (
              <li
                key={line}
                className="flex gap-2 rounded-lg border border-border/60 bg-card px-3 py-2 text-sm"
              >
                <span className="text-primary" aria-hidden>
                  ✓
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeader title="Warum GrünWerk" subtitle="Qualität, die Sie spüren — vom ersten Termin bis zur Übergabe." />
          <div className="grid gap-4 md:grid-cols-3">
            {s.usps.map((u) => (
              <Card key={u.title} className="border-border/70 p-5 shadow-sm">
                <u.icon className="mb-3 size-8 text-primary" aria-hidden />
                <h3 className="font-semibold">{u.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{u.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Ablauf" />
          <ol className="space-y-4">
            {s.steps.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-xl border border-border/70 bg-muted/20 p-4"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2 font-semibold">
                    <step.icon className="size-4 text-primary" aria-hidden />
                    {step.title}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold">Materialien & Qualität</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
            {s.materials}
          </p>
        </section>

        <section>
          <SectionHeader title="Referenz-Impressionen" subtitle="Auswahl typischer Oberflächen und Stimmungen." />
          <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
            {s.gallery.map((src, i) => (
              <div key={src} className="mb-3 break-inside-avoid">
                <div className={i % 3 === 1 ? "h-64" : "h-48"}>
                  <Image
                    src={src}
                    alt={`${s.title} Galeriebild ${i + 1} in ${cityLabel}`}
                    width={800}
                    height={600}
                    className="size-full rounded-lg object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Verwandte Leistungen" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((c) => (
              <ServiceCard
                key={c.slug}
                href={`/leistungen/${c.slug}`}
                image={c.image}
                icon={c.icon}
                title={c.title}
                description={c.description}
                imageAlt={`${c.title} – verwandte Leistung`}
              />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Häufige Fragen zu dieser Leistung" />
          <Accordion multiple={false} className="max-w-3xl">
            {s.faqs.map((f, i) => (
              <AccordionItem key={f.question} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                <AccordionContent>{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="rounded-2xl border border-border/70 bg-muted/20 p-6 md:p-10">
          <SectionHeader
            title={`Jetzt ${s.title} anfragen`}
            subtitle="Kurz beschreiben — wir melden uns innerhalb von 24 Stunden."
          />
          <ContactForm compact className="max-w-xl" />
        </section>
      </div>
    </>
  );
}
