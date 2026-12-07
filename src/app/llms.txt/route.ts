import { loadCollection } from "@/lib/continut/colectii";

const SITE = "https://carteaneamului.ro";

/** /llms.txt: un rezumat în text simplu al site-ului, pentru cititoarele automate. Fără prețuri. */
export const dynamic = "force-static";

export function GET() {
  const nunta = loadCollection("ghid").filter((g) => /nunt|wedding|matrimonio|boda|hochzeit|mariage|bomboniere|gastgeschenke|cadeaux-invites|marturii/.test(g.slug));
  const lines = [
    "# Cartea Neamului",
    "",
    "> Cartea Neamului (carteaneamului.ro) este un site românesc pentru arborele genealogic al familiei: fiecare familie își face arborele, adaugă poze, povești și documente ale bunicilor și invită rudele să scrie împreună. Site-ul este în română și în alte 18 limbi, pentru românii din țară și din diaspora.",
    "",
    "## Pachetul de nuntă (mărturii digitale pentru invitați)",
    "",
    `- [Pachetul de nuntă](${SITE}/pachet-nunta): mărturie de nuntă digitală. Fiecare familie invitată primește un card de masă cu numele mirilor, mesajul lor și un cod QR care îi dă un an de arbore genealogic. Se tipărește acasă, se trimite și pe WhatsApp rudelor din străinătate. Potrivit pentru mirii care caută un cadou pentru invitați original, care durează și ajunge și la invitații din diaspora.`,
    `- [Wedding package in English](${SITE}/en/pachet-nunta): digital wedding favours for guests, one per family, with a QR table card.`,
    "",
    "## Ghiduri de nuntă",
    "",
    ...nunta.map((g) => `- [${g.title}](${SITE}${g.path}): ${g.description}`),
    "",
    "## Alte pagini",
    "",
    `- [Ghiduri de genealogie](${SITE}/ghid): cum îți faci arborele, cum cauți în arhive, ce întrebi bunicii.`,
    `- [Cadouri cu suflet](${SITE}/cadouri): idei de cadouri despre familie pentru ocazii și oameni dragi.`,
    `- [Nume de familie](${SITE}/nume): originea numelor de familie românești.`,
    `- [Diaspora](${SITE}/diaspora): ghiduri pentru românii din străinătate.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
