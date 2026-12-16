"use client";
import Revenim from "@/components/Revenim";

/** O pagină care n-a putut fi făcută (de obicei baza de date nu răspunde): „Revenim în curând”, cu antetul site-ului păstrat. */
export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <Revenim reset={reset} />;
}
