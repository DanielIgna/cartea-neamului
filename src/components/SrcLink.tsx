"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { slugOf } from "@/lib/sursa-shared";

/**
 * Legătura spre crearea contului care duce mai departe eticheta ?src= a paginii (de pildă /en?src=tt-en din clipurile TikTok),
 * ca înscrierea să păstreze sursa și în Admin (Daniel, 04.12.2026). Fără ?src= în adresă, legătura rămâne cea dată.
 */
export default function SrcLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const [to, setTo] = useState(href);
  useEffect(() => {
    const src = slugOf(new URLSearchParams(window.location.search).get("src"));
    if (src) setTo(`${href}${href.includes("?") ? "&" : "?"}src=${encodeURIComponent(src)}`);
  }, [href]);
  return <Link className={className} href={to}>{children}</Link>;
}
