import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { getProject, projectCategoryLabels, projects } from "@/lib/projects-data";
import { absoluteUrl, canonicalMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} | Referenzprojekt`,
    description: p.description,
    ...canonicalMetadata(`/projekte/${slug}`),
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    image: p.gallery,
    description: p.description,
    dateCreated: `${p.year}`,
    locationCreated: { "@type": "Place", name: p.city },
    url: absoluteUrl(`/projekte/${slug}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title={p.title}
        subtitle={p.excerpt}
        image={p.image}
        imageAlt={`Gartenprojekt ${p.title} in ${p.city}`}
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Projekte", href: "/projekte" },
          { label: p.title },
        ]}
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-14">
        <div className="flex flex-wrap gap-2">
          {p.categories.map((c) => (
            <Badge key={c}>{projectCategoryLabels[c]}</Badge>
          ))}
        </div>
        <p className="max-w-3xl text-lg text-muted-foreground">{p.description}</p>
        <p className="text-sm text-muted-foreground">
          Ort: {p.city} · Jahr: {p.year}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {p.gallery.map((src, i) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={src}
                alt={`${p.title} Galerie ${i + 1}`}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </div>
          ))}
        </div>
        <Link
          href="/kontakt"
          className={cn(
            buttonVariants({ size: "lg" }),
            "inline-flex bg-primary text-primary-foreground hover:bg-primary/90",
          )}
        >
          Ähnliches Projekt anfragen
        </Link>
      </div>
    </>
  );
}
