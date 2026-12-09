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
