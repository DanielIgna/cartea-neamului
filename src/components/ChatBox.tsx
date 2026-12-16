"use client";
import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "use-intl";
import { sendMessage } from "@/app/actions";

type Msg = { id: string; mine: boolean; body: string; at: string };
const when = (iso: string, locale: string) => new Date(iso).toLocaleString(locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** Conversația: mesajele noi apar singure (reîmprospătare la 30 de secunde cât tabul e în față). */
export default function ChatBox({ treeId, to, messages, canSend, reason }: { treeId: string; to: string; messages: Msg[]; canSend: boolean; reason: string | null }) {
  const router = useRouter();
  const t = useTranslations("Chat"), locale = useLocale();
  const [state, action, pending] = useActionState(sendMessage, null);
  const form = useRef<HTMLFormElement>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state && "ok" in state) { form.current?.reset(); router.refresh(); } }, [state]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [messages.length]);
  // La 30 de secunde (era 8, 16.12.2026: baza Neon să poată dormi), doar cât tabul e în față; la întoarcere, o dată pe loc.
  useEffect(() => {
    let t: ReturnType<typeof setInterval> | undefined;
    const start = () => { if (!t) t = setInterval(() => router.refresh(), 30_000); };
    const stop = () => { clearInterval(t); t = undefined; };
    const onVis = () => { if (document.visibilityState === "visible") { router.refresh(); start(); } else stop(); };
    if (document.visibilityState === "visible") start();
    document.addEventListener("visibilitychange", onVis);
    return () => { stop(); document.removeEventListener("visibilitychange", onVis); };
  }, [router]);
  return (
    <>
      <div className="chat" style={{ margin: "14px 0" }}>
        {messages.length ? messages.map((m) => (
          <div key={m.id} className={`bubble${m.mine ? " me" : ""}`}>{m.body}<small>{when(m.at, locale)}</small></div>
        )) : <p className="muted">{t("noMessages")}</p>}
        <div ref={end} />
      </div>
      {canSend ? (
        <form ref={form} action={action} className="form">
          <input type="hidden" name="treeId" value={treeId} />
          <input type="hidden" name="to" value={to} />
          <textarea name="body" required placeholder={t("placeholder")} style={{ minHeight: 70 }}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.current?.requestSubmit(); } }} />
          {state && "error" in state && <p className="err">{state.error}</p>}
          <div className="actions"><button className="btn primary" disabled={pending}>{pending ? t("sending") : t("send")}</button></div>
        </form>
      ) : <p className="muted">{reason}</p>}
    </>
  );
}
