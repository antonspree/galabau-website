import type { Metadata } from "next";

import { PageHero } from "@/components/ui/page-hero";
import { cityLabel } from "@/lib/config";
import { projects } from "@/lib/projects-data";
import { canonicalMetadata } from "@/lib/seo";

import { ProjectsClient } from "./projects-client";

export const metadata: Metadata = {
  title: "Projekte & Referenzen | GrünWerk Galabau",
  description: `Unsere abgeschlossenen Gartenprojekte als Inspiration. Gartengestaltung, Terrassenbau, Pflasterarbeiten und mehr — in ${cityLabel} und NRW.`,
  ...canonicalMetadata("/projekte"),
};

export default function ProjektePage() {
  return (
    <>
      <PageHero
        title="Projekte & Referenzen"
        subtitle="Inspiration für Ihren Außenbereich — real umgesetzt von unserem Team."
        image="https://images.unsplash.com/photo-1598902108854-10e335adac99?w=1600&q=85"
        imageAlt="Modern gestalteter Garten als Referenzprojekt Galabau"
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Projekte" },
        ]}
      />
      <ProjectsClient projects={projects} />
    </>
  );
}
