/**
 * Scrie src/lib/continut/nume-limbi-generat.ts: pentru fiecare nume de familie, limbile în care e tradusă pagina lui. Lista mică
 * e citită de middleware (care nu poate citi fișierele de traduceri) ca să știe ce adrese /en/nume/<slug> au text adevărat.
 * Rulare: npx tsx scripts/nume-limbi.ts (testul tests/nume-limbi.test.ts spune când trebuie rulat din nou).
 */
import { writeFileSync } from "node:fs";
import { nameLangsSource } from "@/lib/continut/nume-limbi";

writeFileSync("src/lib/continut/nume-limbi-generat.ts", nameLangsSource());
console.log("Scris src/lib/continut/nume-limbi-generat.ts");
