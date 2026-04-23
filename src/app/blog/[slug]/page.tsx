import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
import { blogPosts, getBlogPost } from "@/lib/blog-data";
import { siteConfig } from "@/lib/config";
import { absoluteUrl, canonicalMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.teaser,
    ...canonicalMetadata(`/blog/${slug}`),
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.legalName },
    description: post.teaser,
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title={post.title}
        subtitle={`${post.category} · ${post.readMinutes} min Lesezeit`}
        image={post.image}
        imageAlt={`Blogartikel: ${post.title}`}
        breadcrumb={[
          { label: "Startseite", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-14">
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Badge>{post.category}</Badge>
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("de-DE")}</time>
          <span>·</span>
          <span>{post.author}</span>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
        {post.content.map((para, i) => (
          <p key={i} className="leading-relaxed text-muted-foreground">
            {para}
          </p>
        ))}
      </article>
    </>
  );
}
