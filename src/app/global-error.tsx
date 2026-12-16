"use client";
import "./globals.css";
import Revenim from "@/components/Revenim";

/**
 * Când nici cadrul paginii nu poate fi făcut (de pildă baza de date nu răspunde la citirea contului): pagina are propriul
 * <html>, ca în app/global-not-found.tsx, și spune „Revenim în curând” în limba browserului.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ro">
      <body>
        <div className="wrap"><Revenim reset={reset} /></div>
      </body>
    </html>
  );
}
