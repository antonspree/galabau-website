import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  image: string;
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  imageAlt: string;
};

export function ServiceCard({
  image,
  icon: Icon,
  title,
  description,
  href,
  imageAlt,
}: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden border-border/80 p-0 shadow-sm transition-shadow hover:shadow-md">
      <Link href={href} className="block focus-visible:outline-none">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute left-3 top-3 rounded-full bg-background/90 p-2 shadow-sm ring-1 ring-border">
            <Icon className="size-5 text-primary" aria-hidden />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-primary/95 px-4 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 group-hover:translate-y-0">
            <span>Mehr erfahren</span>
            <span aria-hidden>→</span>
          </div>
        </div>
        <div className="space-y-2 p-5">
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </Link>
    </Card>
  );
}

export function serviceCardLinkClass() {
  return cn(
    "inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline",
  );
}
