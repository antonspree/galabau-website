import Image from "next/image";

import type { BreadcrumbItem } from "@/components/ui/breadcrumb-nav";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  breadcrumb?: BreadcrumbItem[];
};

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[50vh] overflow-hidden md:min-h-[55vh]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-end gap-4 px-4 pb-16 pt-28 md:pb-20 md:pt-36">
        {breadcrumb?.length ? <BreadcrumbNav items={breadcrumb} /> : null}
        <div className={cn("max-w-3xl space-y-4 text-white")}>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="text-lg text-white/85 md:text-xl">{subtitle}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
