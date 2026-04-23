import type { Metadata } from "next";

import { siteUrl } from "@/lib/config";

export function absoluteUrl(path = "/") {
  const base = siteUrl.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export function canonicalMetadata(path: string): Pick<Metadata, "alternates"> {
  return { alternates: { canonical: absoluteUrl(path) } };
}
