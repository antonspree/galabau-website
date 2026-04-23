"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Leaf, Menu, Phone } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/config";
import { serviceNavItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const mainLinks = [
  { href: "/", label: "Startseite" },
  { href: "/projekte", label: "Projekte" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/blog", label: "Blog" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent backdrop-blur-md transition-shadow",
        scrolled
          ? "border-border/60 bg-background/95 shadow-sm dark:bg-stone-900/95"
          : "bg-white/90 dark:bg-stone-900/90",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
            <Leaf className="size-5" aria-hidden />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Hauptnavigation">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            Startseite
          </Link>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition hover:text-foreground"
              aria-expanded="false"
              aria-haspopup="true"
            >
              Leistungen
              <span className="text-xs" aria-hidden>
                ▾
              </span>
            </button>
            <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-[min(90vw,640px)] -translate-x-1/2 pt-3 opacity-0 transition group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-border/80 bg-popover p-4 text-popover-foreground shadow-lg ring-1 ring-foreground/5">
                <div className="grid grid-cols-2 gap-2">
                  {serviceNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-sm transition hover:bg-muted"
                    >
                      <div className="font-medium text-foreground">{item.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.description}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-3 border-t border-border/60 pt-3">
                  <Link
                    href="/leistungen"
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Alle Leistungen ansehen →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {mainLinks
            .filter((l) => l.href !== "/")
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
          >
            <Phone className="size-4" aria-hidden />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            Kostenlos anfragen
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            aria-label="Anrufen"
            className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
          >
            <Phone className="size-4" />
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Menü öffnen"
              render={<Button variant="outline" size="icon" />}
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100vw,380px)]">
              <SheetHeader>
                <SheetTitle>Menü</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="text-base font-medium"
                >
                  Startseite
                </Link>
                <div>
                  <p className="mb-2 text-sm font-semibold text-muted-foreground">
                    Leistungen
                  </p>
                  <div className="flex flex-col gap-2">
                    {serviceNavItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="text-sm text-foreground hover:text-primary"
                      >
                        {item.title}
                      </Link>
                    ))}
                    <Link
                      href="/leistungen"
                      onClick={() => setOpen(false)}
                      className="text-sm font-semibold text-primary"
                    >
                      Alle Leistungen →
                    </Link>
                  </div>
                </div>
                {mainLinks
                  .filter((l) => l.href !== "/")
                  .map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-base font-medium"
                    >
                      {link.label}
                    </Link>
                  ))}
                <Link
                  href="/kontakt"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ size: "default" }),
                    "mt-4 bg-primary text-primary-foreground hover:bg-primary/90",
                  )}
                >
                  Kostenlos anfragen
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
