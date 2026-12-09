/**
 * Datele structurate ale unei pagini (JSON-LD), citite de motoarele de căutare; nu se văd pe pagină.
 * AEO (09.12.2026): orice Article primește și `speakable` (titlul și rezumatul de sus), partea pe care asistenții vocali și
 * motoarele cu răspunsuri o citează întâi, dacă pagina nu și-a pus deja una.
 */
export function withSpeakable<T>(data: T): T {
  if (Array.isArray(data)) return data.map(withSpeakable) as T;
  if (!data || typeof data !== "object") return data;
  const o = data as Record<string, unknown>;
  if (Array.isArray(o["@graph"])) return { ...o, "@graph": o["@graph"].map(withSpeakable) } as T;
  if (o["@type"] === "Article" && !o.speakable) return { ...o, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".lead"] } } as T;
  return data;
}

export default function JsonLd({ data }: { data: object }) {
  // „<” scris ca <, ca textul să nu poată închide eticheta <script>.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(withSpeakable(data)).replace(/</g, "\\u003c") }} />;
}
