import type { Locale } from "@/i18n/locales";

/** Adresa și numele scurt al paginii „Ghid și comparație”, fără importuri de pe server (subsol, meniuri, llms.txt). */
export const HUB_PATH = "/arbore-genealogic-online";

const NAV: Record<string, string> = {
  ro: "Arbore online sau de mână", en: "Online vs hand-drawn family tree", fr: "Arbre en ligne ou dessiné", es: "Árbol en línea o dibujado",
  it: "Albero online o disegnato", de: "Stammbaum online oder gezeichnet", nl: "Stamboom online of getekend", pt: "Árvore online ou desenhada",
  hu: "Online vagy kézzel rajzolt családfa", he: "עץ משפחה מקוון או מצויר", el: "Γενεαλογικό δέντρο online ή ζωγραφιστό",
  sv: "Släktträd online eller ritat", da: "Stamtræ online eller tegnet", nb: "Slektstre på nett eller tegnet", uk: "Родовід онлайн чи намальований",
  sr: "Porodično stablo onlajn ili crtano", bg: "Родословно дърво онлайн или рисувано", tr: "Çevrimiçi ya da elle çizilmiş soy ağacı",
};
export const hubNav = (l: Locale) => NAV[l === "en-GB" || l === "en-US" ? "en" : l] ?? NAV.en;

/** Paginile din etapa 3 AEO (09.12.2026), pentru subsol: numele scurt în ro/en/it/es/de/fr; restul limbilor merg la engleză. */
const AEO3_LANGS = ["ro", "en", "it", "es", "de", "fr"];
const ABOUT: Record<string, string> = { ro: "Despre noi", en: "About us", it: "Chi siamo", es: "Quiénes somos", de: "Über uns", fr: "À propos" };
const CHOOSE: Record<string, string> = { ro: "Cum alegi un site de genealogie", en: "Choosing a family tree site", it: "Scegliere un sito di genealogia", es: "Elegir una web de genealogía", de: "Genealogie-Seite wählen", fr: "Choisir un site de généalogie" };
const key3 = (l: Locale) => (l === "en-GB" || l === "en-US" ? "en" : l);
/** Limba paginii AEO pentru subsol: limba vizitatorului dacă pagina e scrisă în ea, altfel engleza (en-GB). */
export const aeo3Locale = (l: Locale): Locale => (AEO3_LANGS.includes(key3(l)) ? l : "en-GB");
export const aboutNav = (l: Locale) => ABOUT[key3(aeo3Locale(l))];
export const chooseNav = (l: Locale) => CHOOSE[key3(aeo3Locale(l))];
