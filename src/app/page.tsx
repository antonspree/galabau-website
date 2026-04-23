import type { Metadata } from "next";

import { HomeFaq } from "@/components/home/home-faq";
import { HomeFinalCta } from "@/components/home/home-final-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HomeProcess } from "@/components/home/home-process";
import { HomeProjectsPreview } from "@/components/home/home-projects-preview";
import { HomeServiceArea } from "@/components/home/home-service-area";
import { HomeServicesGrid } from "@/components/home/home-services-grid";
import { HomeTestimonials } from "@/components/home/home-testimonials";
import { HomeTrustBar } from "@/components/home/home-trust-bar";
import { HomeUsp } from "@/components/home/home-usp";
import { siteConfig } from "@/lib/config";
import { homeFaq } from "@/lib/home-content";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  ...canonicalMetadata("/"),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeHero />
      <HomeTrustBar />
      <HomeUsp />
      <HomeServicesGrid />
      <HomeProjectsPreview />
      <HomeProcess />
      <HomeTestimonials />
      <HomeFaq />
      <HomeServiceArea />
      <HomeFinalCta />
    </>
  );
}
