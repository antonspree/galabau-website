"use client";

import { useEffect, useRef, useState } from "react";

import { SectionHeader } from "@/components/ui/section-header";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { homeTestimonials } from "@/lib/home-content";

export function HomeTestimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (paused) return;
    const id = window.setInterval(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const next = el.scrollLeft + 1;
      el.scrollLeft = next >= max - 2 ? 0 : next;
    }, 32);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      className="bg-forest-800 py-16 text-white md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Google Bewertungen"
          title="Was unsere Kunden sagen"
          subtitle="Über 127 verifizierte Bewertungen — Ø 4,9 von 5 Sternen"
          centered
          inverted
        />
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">
            <span className="text-amber-300">G</span>
            <span>Google</span>
            <span className="font-semibold">4,9</span>
            <span className="text-white/70">(127)</span>
          </div>
        </div>
      </div>
      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {homeTestimonials.map((t) => (
          <div
            key={t.name}
            className="shrink-0 scroll-mx-4"
            style={{ scrollSnapAlign: "start" }}
          >
            <TestimonialCard
              name={t.name}
              rating={t.rating}
              text={t.text}
              service={t.service}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
