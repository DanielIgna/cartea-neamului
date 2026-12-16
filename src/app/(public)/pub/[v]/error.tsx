"use client";
import Revenim from "@/components/Revenim";

/** O pagină publică care n-a putut fi făcută (prima dată, fără o versiune bună în cache): „Revenim în curând”. */
export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <Revenim reset={reset} />;
}
