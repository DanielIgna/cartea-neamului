/**
 * „Concentrarea” site-ului în Google (Daniel, 10.12.2026: „vreau să îl faci să meargă”).
 *
 * După căderea din 25.11.2026, Google a coborât tot site-ul (poziția medie 11 → ~50): un site tânăr, fără legături din afară,
 * cu mii de pagini făcute din date (localități, nume traduse). Ca Google să judece site-ul după paginile scrise de mână
 * (ghiduri, glosar, unelte, diaspora, nume românești), paginile de localități și numele traduse primesc „noindex, follow” și ies
 * din sitemap. Rămân deschise oamenilor și legate din site.
 *
 * Excepție: localitățile pe care Google le-a arătat deja în căutări (Search Console, 10.11–09.12.2026), ca să nu pierdem ce merge.
 * Hub-urile (/localitati, /localitati/<județ>, /<limbă>/nume) rămân în Google.
 *
 * Ca să întorci totul cum era: SEO_FOCUS = false.
 */
export const SEO_FOCUS = true;

/** Localitățile cu afișări în Google în ultimele 30 de zile (rămân indexate). */
export const FOCUS_KEEP_LOCALITIES: ReadonlySet<string> = new Set([
  "/localitati/arad/chisineu-cris",
  "/localitati/arad/ineu",
  "/localitati/arad/siria",
  "/localitati/arges/curtea-de-arges",
  "/localitati/arges/stefanesti",
  "/localitati/bacau/poduri",
  "/localitati/bihor/valea-lui-mihai",
  "/localitati/botosani/dorohoi",
  "/localitati/brasov/ghimbav",
  "/localitati/buzau/berca",
  "/localitati/buzau/merei",
  "/localitati/caras-severin/anina",
  "/localitati/caras-severin/baile-herculane",
  "/localitati/caras-severin/bocsa",
  "/localitati/caras-severin/caransebes",
  "/localitati/caras-severin/oravita",
  "/localitati/caras-severin/otelu-rosu",
  "/localitati/cluj/gilau",
  "/localitati/constanta/murfatlar",
  "/localitati/constanta/navodari",
  "/localitati/constanta/ovidiu",
  "/localitati/constanta/valu-lui-traian",
  "/localitati/dolj/dabuleni",
  "/localitati/dolj/filiasi",
  "/localitati/dolj/podari",
  "/localitati/giurgiu/bolintin-deal",
  "/localitati/giurgiu/floresti-stoenesti",
  "/localitati/hunedoara/deva",
  "/localitati/ialomita/slobozia",
  "/localitati/ilfov/chitila",
  "/localitati/mehedinti/drobeta-turnu-severin",
  "/localitati/mehedinti/vanju-mare",
  "/localitati/neamt/pipirig",
  "/localitati/prahova/paulesti",
  "/localitati/satu-mare/ardud",
  "/localitati/satu-mare/carei",
  "/localitati/satu-mare/livada",
  "/localitati/satu-mare/negresti-oas",
  "/localitati/satu-mare/tasnad",
  "/localitati/satu-mare/turt",
  "/localitati/suceava/arbore",
  "/localitati/suceava/campulung-moldovenesc",
  "/localitati/suceava/ipotesti",
  "/localitati/suceava/milisauti",
  "/localitati/suceava/vatra-dornei",
  "/localitati/suceava/vicovu-de-sus",
  "/localitati/valcea/berbesti",
]);

/** null = pagina de localitate rămâne în Google; altfel motivul. */
export function localityFocusGate(path: string, focus = SEO_FOCUS): string | null {
  if (!focus || FOCUS_KEEP_LOCALITIES.has(path)) return null;
  return "concentrare SEO (10.12.2026): localitățile fără afișări în Google stau deocamdată în afara indexului";
}
