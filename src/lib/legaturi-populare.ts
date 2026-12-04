/**
 * Paginile spre care trimite subsolul în română (26.11.2026): cele care au deja afișări în Google, plus câteva noi și importante.
 * Search Console arăta că legăturile interne mergeau mai ales spre /termeni, /parteneri și /cadou-de-sarbatori (din subsol), iar
 * ghidurile primeau puține. Lista se schimbă după raportul săptămânal: scoate ce nu mai are afișări, pune ce urcă.
 */
export const POPULAR_LINKS: { href: string; label: string }[] = [
  { href: "/glosar/act-de-nastere", label: "Actul de naștere" },
  { href: "/ghid/scrierea-chirilica-romaneasca", label: "Alfabetul chirilic românesc" },
  { href: "/glosar/livret-militar", label: "Livretul militar" },
  { href: "/unelte/rudenie/cumnat", label: "Cine e cumnatul" },
  { href: "/ghid/grade-de-rudenie", label: "Gradele de rudenie" },
  { href: "/ghid/transcrierea-actelor-din-strainatate", label: "Transcrierea actelor din străinătate" },
  // 01.12.2026: diaspora are acum rândul ei („Românii din:”); aici, termenii cu afișări și fără clicuri.
  { href: "/glosar/prenume", label: "Ce este prenumele" },
  { href: "/glosar/patronimic", label: "Patronimicul" },
  { href: "/glosar/clacas", label: "Clăcașii" },
  { href: "/ghid/carte-cu-arborele-genealogic", label: "Cartea familiei" },
  { href: "/ghid/nasterea-lui-isus-in-evanghelii", label: "Povestea Nașterii" },
  { href: "/ghid/traditii-de-craciun-romanesti", label: "Tradiții de Crăciun" },
];

/**
 * Nunta și cadourile (Daniel, 04.12.2026: „indexează pentru miri, mărturiile la prețuri bune”, și cadourile de sărbători):
 * paginile de nuntă erau „descoperite, neindexate”, iar o legătură din subsolul fiecărei pagini în română le dă greutate.
 */
export const SHOP_FOOTER: { href: string; label: string }[] = [
  { href: "/pachet-nunta", label: "Mărturii de nuntă" },
  { href: "/invitatii-nunta", label: "Invitații de nuntă" },
  { href: "/accesorii-nunta", label: "Accesorii de nuntă" },
  { href: "/ghid/marturii-de-nunta", label: "Idei de mărturii" },
  { href: "/cadou-de-sarbatori", label: "Cadou de Crăciun" },
  { href: "/cadouri/pentru-bunici", label: "Cadouri pentru bunici" },
  // 04.12.2026: paginile studiourilor partenere erau „descoperite, neindexate”, fără nicio pagină care să le trimită.
  { href: "/studiouri-partenere/sector-5-sannicolau-mare", label: "Studio foto Sector 5 (Timiș)" },
  { href: "/studiouri-partenere/fotografi-nunti-botezuri-familie", label: "Fotografi de nuntă" },
  { href: "/studiouri-partenere", label: "Studiouri partenere" },
];

/**
 * Țările cu cei mai mulți români (01.12.2026), legate din subsolul fiecărei pagini în română și engleză: paginile de diaspora
 * primeau puține legături interne, iar Google le lăsa „descoperite, neindexate”. Câte o legătură de pe toate paginile site-ului
 * îi arată lui Google că sunt pagini importante.
 */
export const DIASPORA_FOOTER: { slug: string; ro: string; en: string }[] = [
  { slug: "italia", ro: "Italia", en: "Italy" },
  { slug: "spania", ro: "Spania", en: "Spain" },
  { slug: "germania", ro: "Germania", en: "Germany" },
  { slug: "marea-britanie", ro: "Marea Britanie", en: "UK" },
  { slug: "franta", ro: "Franța", en: "France" },
  { slug: "austria", ro: "Austria", en: "Austria" },
  { slug: "belgia", ro: "Belgia", en: "Belgium" },
  { slug: "irlanda", ro: "Irlanda", en: "Ireland" },
  { slug: "portugalia", ro: "Portugalia", en: "Portugal" },
  { slug: "statele-unite", ro: "SUA", en: "USA" },
  { slug: "canada", ro: "Canada", en: "Canada" },
  { slug: "republica-moldova", ro: "Republica Moldova", en: "Moldova" },
];
