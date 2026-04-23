"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  projectCategoryLabels,
  type Project,
  type ProjectCategory,
} from "@/lib/projects-data";

const filters: { id: ProjectCategory | "alle"; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "gartengestaltung", label: "Gartengestaltung" },
  { id: "terrassenbau", label: "Terrassenbau" },
  { id: "pflasterarbeiten", label: "Pflasterarbeiten" },
  { id: "gartenpflege", label: "Gartenpflege" },
  { id: "teiche", label: "Teiche" },
  { id: "zaeune", label: "Zäune" },
];

export function ProjectsClient({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]["id"]>("alle");

  const filtered = useMemo(() => {
    if (active === "alle") return projects;
    return projects.filter((p) => p.categories.includes(active));
  }, [active, projects]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Button
            key={f.id}
            type="button"
            variant={active === f.id ? "default" : "outline"}
            size="sm"
            className={active === f.id ? "bg-primary text-primary-foreground" : ""}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((p) => (
          <article
            key={p.slug}
            className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm"
          >
            <Link href={`/projekte/${p.slug}`} className="group block">
              <div className="relative h-56 w-full">
                <Image
                  src={p.image}
                  alt={`Projekt ${p.title}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="space-y-2 p-4">
                <div className="flex flex-wrap gap-1">
                  {p.categories.map((c) => (
                    <Badge key={c} variant="secondary" className="text-xs">
                      {projectCategoryLabels[c]}
                    </Badge>
                  ))}
                </div>
                <h2 className="font-serif text-lg font-semibold leading-snug group-hover:text-primary">
                  {p.title}
                </h2>
                <p className="text-sm text-muted-foreground">{p.description}</p>
                <p className="text-xs text-muted-foreground">
                  {p.city} · {p.year}
                </p>
                <span className="text-sm font-medium text-primary">Projekt ansehen →</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
