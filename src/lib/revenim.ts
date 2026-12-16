/**
 * „Revenim în curând” (Daniel, 16.12.2026): ce vede omul când baza de date nu răspunde (la intrarea în cont, în arbori sau pe o
 * pagină care nu e în cache), în loc de un ecran de eroare. Text scurt, în toate limbile site-ului; fără detalii tehnice.
 * Stă aici, nu în mesajele i18n, pentru că se arată și când cadrul paginii (cu mesajele lui) n-a putut fi făcut.
 */
export type RevenimText = { title: string; text: string; retry: string; home: string };

export const REVENIM: Record<string, RevenimText> = {
  ro: { title: "Revenim în curând", text: "Site-ul are o mică pauză și pornește din nou în câteva clipe. Datele tale sunt în siguranță. Încearcă din nou peste un minut.", retry: "Încearcă din nou", home: "Prima pagină" },
  en: { title: "Back in a moment", text: "The site is taking a short break and will be back in a few moments. Your data is safe. Please try again in a minute.", retry: "Try again", home: "Home page" },
  fr: { title: "Nous revenons bientôt", text: "Le site fait une courte pause et sera de retour dans quelques instants. Vos données sont en sécurité. Réessayez dans une minute.", retry: "Réessayer", home: "Accueil" },
  es: { title: "Volvemos enseguida", text: "El sitio hace una breve pausa y volverá en unos instantes. Tus datos están seguros. Inténtalo de nuevo en un minuto.", retry: "Intentar de nuevo", home: "Inicio" },
  nl: { title: "We zijn zo terug", text: "De site neemt een korte pauze en is zo weer beschikbaar. Je gegevens zijn veilig. Probeer het over een minuut opnieuw.", retry: "Opnieuw proberen", home: "Startpagina" },
  de: { title: "Gleich wieder da", text: "Die Seite macht eine kurze Pause und ist gleich wieder erreichbar. Deine Daten sind sicher. Bitte versuche es in einer Minute erneut.", retry: "Erneut versuchen", home: "Startseite" },
  it: { title: "Torniamo subito", text: "Il sito fa una breve pausa e torna tra pochi istanti. I tuoi dati sono al sicuro. Riprova tra un minuto.", retry: "Riprova", home: "Pagina iniziale" },
  hu: { title: "Hamarosan visszatérünk", text: "Az oldal rövid szünetet tart, és néhány pillanat múlva újra elérhető. Az adataid biztonságban vannak. Próbáld újra egy perc múlva.", retry: "Újra", home: "Kezdőlap" },
  he: { title: "נחזור בקרוב", text: "האתר בהפסקה קצרה ויחזור בעוד רגעים ספורים. הנתונים שלך בטוחים. נסו שוב בעוד דקה.", retry: "נסו שוב", home: "דף הבית" },
  pt: { title: "Voltamos já", text: "O site está a fazer uma pequena pausa e volta dentro de momentos. Os seus dados estão seguros. Tente novamente dentro de um minuto.", retry: "Tentar novamente", home: "Página inicial" },
  el: { title: "Επιστρέφουμε σύντομα", text: "Ο ιστότοπος κάνει ένα μικρό διάλειμμα και θα επιστρέψει σε λίγα λεπτά. Τα δεδομένα σας είναι ασφαλή. Δοκιμάστε ξανά σε ένα λεπτό.", retry: "Δοκιμάστε ξανά", home: "Αρχική σελίδα" },
  sv: { title: "Strax tillbaka", text: "Webbplatsen tar en kort paus och är snart tillbaka. Dina uppgifter är säkra. Försök igen om en minut.", retry: "Försök igen", home: "Startsida" },
  da: { title: "Vi er snart tilbage", text: "Siden holder en kort pause og er tilbage om et øjeblik. Dine data er sikre. Prøv igen om et minut.", retry: "Prøv igen", home: "Forside" },
  nb: { title: "Vi er snart tilbake", text: "Nettstedet tar en kort pause og er tilbake om et øyeblikk. Dataene dine er trygge. Prøv igjen om et minutt.", retry: "Prøv igjen", home: "Forside" },
  uk: { title: "Скоро повернемося", text: "Сайт робить коротку перерву і за мить запрацює знову. Ваші дані в безпеці. Спробуйте ще раз за хвилину.", retry: "Спробувати ще раз", home: "Головна сторінка" },
  sr: { title: "Vraćamo se uskoro", text: "Sajt pravi kratku pauzu i vratiće se za nekoliko trenutaka. Vaši podaci su bezbedni. Pokušajte ponovo za minut.", retry: "Pokušaj ponovo", home: "Početna strana" },
  bg: { title: "Връщаме се скоро", text: "Сайтът прави кратка пауза и ще се върне след малко. Данните ви са в безопасност. Опитайте отново след минута.", retry: "Опитай отново", home: "Начална страница" },
  tr: { title: "Birazdan döneceğiz", text: "Site kısa bir mola veriyor ve birkaç dakika içinde geri dönecek. Verileriniz güvende. Lütfen bir dakika sonra tekrar deneyin.", retry: "Tekrar dene", home: "Ana sayfa" },
};

/** Textul pentru limba paginii (en-GB / en-US → en); altfel româna. */
export function revenimFor(lang: string | null | undefined): RevenimText {
  const l = (lang ?? "").toLowerCase();
  return REVENIM[l] ?? REVENIM[l.split("-")[0]] ?? REVENIM.ro;
}
