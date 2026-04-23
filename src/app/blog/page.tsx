import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
import { blogPosts } from "@/lib/blog-data";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Garten-Blog | Tipps & Wissen | GrünWerk Galabau",
  description:
    "Gartengestaltung, Pflege-Tipps, Saisonales und mehr — der GrünWerk-Blog für alle, die ihren Garten lieben.",
  ...canonicalMetadata("/blog"),
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Garten-Blog"
        subtitle="Praxisnahe Tipps zu Planung, Pflege und Materialien — kompakt auf den Punkt gebracht."
        image="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1600&q=85"
        imageAlt="Gepflegter Rasen und Garten als Blog-Thema Galabau"
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Blog" },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-video">
                <Image
                  src={post.image}
                  alt={`Blog: ${post.title}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <Badge variant="secondary">{post.category}</Badge>
                <h2 className="font-serif text-lg font-semibold leading-snug group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="line-clamp-3 text-sm text-muted-foreground">{post.teaser}</p>
                <div className="mt-auto flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("de-DE")}
                  </time>
                  <span>{post.readMinutes} min Lesezeit</span>
                  <span>{post.author}</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
