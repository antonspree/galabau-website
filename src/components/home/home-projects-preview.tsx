import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { homeFeaturedProjects } from "@/lib/home-content";
import { cn } from "@/lib/utils";

export function HomeProjectsPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <SectionHeader
        title="Ausgewählte Projekte"
        subtitle="Überzeugen Sie sich selbst — echte Gärten, echte Kunden, echte Qualität."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {homeFeaturedProjects.map((p) => (
          <Link
            key={p.slug}
            href={`/projekte/${p.slug}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/60 shadow-sm"
          >
            <Image
              src={p.image}
              alt={`Referenzprojekt: ${p.title}`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 transition group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 space-y-2 p-5 text-white">
              <div className="flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className="bg-white/15 text-xs text-white hover:bg-white/25"
                  >
                    {t}
                  </Badge>
                ))}
              </div>
              <h3 className="font-serif text-lg font-semibold leading-snug">{p.title}</h3>
              <p className="text-sm text-white/80">{p.category}</p>
              <span className="inline-flex text-sm font-medium text-emerald-200 opacity-0 transition group-hover:opacity-100">
                Ansehen →
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link
          href="/projekte"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          Alle {siteConfig.projectsCompleted}+ Projekte entdecken →
        </Link>
      </div>
    </section>
  );
}
