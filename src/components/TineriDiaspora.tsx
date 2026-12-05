import Link from "next/link";
import SrcLink from "@/components/SrcLink";

/**
 * Blocul pentru tinerii crescuți în străinătate, cu părinți sau bunici români, doar pe /en (Daniel, 04.12.2026): clipurile în
 * engleză de pe TikTok și Instagram trimit la /en?src=tt-en / ig-en. Textul e scris direct în engleză, fără variante în alte
 * limbi; butoanele duc mai departe ?src= (src/components/SrcLink.tsx). Fără ADN, fără carte tipărită, fără reduceri.
 */
const SIGNUP = "/intrare?mod=cont-nou";

const WORDS: [string, string][] = [
  ["dor", "a longing for someone or somewhere you love"],
  ["neam", "your whole family, through the generations"],
  ["bunica", "grandma"],
  ["puiule", "“little one”, said with lots of love"],
];

/** Sub banner: titlul, cele 2–3 fraze și butonul principal. */
export function TineriSus() {
  return (
    <section className="lp-band lp-light lp-tineri" aria-labelledby="lp-tineri">
      <div className="lp-in">
        <header className="lp-head">
          <h2 id="lp-tineri">Grew up abroad with Romanian parents? Discover your <i>neam</i>.</h2>
          <p>Cartea Neamului (The Book of Your Family) is a place where your whole family builds its family tree together. Add your parents, your <i>bunici</i> and the villages they came from, keep old photos and stories, and turn it all into your family book (PDF).</p>
          <div className="lp-actions" style={{ justifyContent: "center" }}>
            <SrcLink className="lp-btn lp-btn-gold" href={SIGNUP}>Start your family tree – free<span aria-hidden="true">→</span></SrcLink>
          </div>
        </header>
      </div>
    </section>
  );
}

/** Cei trei pași, cuvintele de acasă, legătura spre diaspora și îndemnul de final. */
export function TineriPasi({ freeNote }: { freeNote: string | null }) {
  return (
    <section className="lp-band lp-paper lp-tineri" aria-labelledby="lp-tineri-pasi">
      <div className="lp-in" style={{ maxWidth: 820 }}>
        <h2 id="lp-tineri-pasi">How to build it together with your parents and grandparents</h2>
        <ol className="lp-steps">
          <li><b>Ask your parents</b>Which village did our family come from?</li>
          <li><b>Add names, photos and stories together</b>Everyone can add their part.</li>
          <li><b>Turn your tree into your family book (PDF)</b>A gift for your parents and <i>bunici</i>.</li>
        </ol>
        <h3 style={{ marginTop: 40 }}>Romanian words you’ll hear at home</h3>
        <dl className="lp-words">
          {WORDS.map(([w, m]) => <div key={w}><dt lang="ro">{w}</dt><dd>{m}</dd></div>)}
        </dl>
        <p>
          Curious about your surname? <Link href="/en/nume">Romanian surnames explained</Link>. Looking for Romanians where you live?{" "}
          <Link href="/en/diaspora">Romanians around the world</Link>.
        </p>
        <div className="lp-actions">
          <SrcLink className="lp-btn lp-btn-gold" href={SIGNUP}>Start free with your family<span aria-hidden="true">→</span></SrcLink>
        </div>
        {freeNote && <p className="lp-free" style={{ color: "inherit" }}>{freeNote}</p>}
      </div>
    </section>
  );
}
