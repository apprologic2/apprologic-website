"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { youtrackForm as yt } from "@/content/site";

/**
 * Bindet das YouTrack-Online-Formular ein (Block ```youtrack in Markdown).
 *
 * Script-Tags im JSX führt React nicht aus. Deshalb wird das Script von YouTrack
 * nach dem Mounten erzeugt und in den Container gehängt; es baut das Formular
 * an dieser Stelle auf. Beim Verlassen der Seite wird der Container geleert,
 * sodass das Formular bei der Rückkehr genau einmal neu entsteht.
 *
 * Mit yt.consent = true (content/site.ts) lädt das Formular erst nach einem Klick,
 * vorher wird keine Verbindung zu YouTrack oder Google aufgebaut. Bis dahin zeigt eine Karte
 * Überschrift, Einleitung und angedeutete Felder, damit das Formular als solches erkennbar ist.
 * Ohne JavaScript oder wenn das Script nicht lädt, steht die E-Mail-Adresse da.
 * Einen Link, der das Formular extern bei YouTrack öffnet, gibt es bewusst nicht.
 */
export default function YouTrackForm({ mail }: { mail: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(!yt.consent);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const el = box.current;
    if (!load || !el) return;
    setState("loading");
    const s = document.createElement("script");
    s.id = yt.id;
    s.src = `${yt.url}/static/simplified/form/form-entry.js`;
    s.setAttribute("data-yt-url", yt.url);
    s.setAttribute("data-theme", yt.theme);
    s.setAttribute("data-lang", yt.lang);
    s.onload = () => setState("ready");
    s.onerror = () => setState("error");
    el.replaceChildren(s);
    return () => { s.onload = s.onerror = null; el.replaceChildren(); };
  }, [load]);

  const fallback = (
    <p className="yt-fallback">
      {yt.fallback} {mail}
    </p>
  );

  return (
    <div className="yt-form">
      {!load && (
        <div className="yt-consent">
          <div className="yt-head">
            <span className="yt-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5h16v11H8l-4 4z" /><path d="M8 9.5h8M8 12.5h5" />
              </svg>
            </span>
            <h2>{yt.title}</h2>
            <p>{yt.intro}</p>
          </div>
          {/* Angedeutete Formularfelder, damit sofort erkennbar ist, was nach dem Laden erscheint */}
          <div className="yt-preview">
            <div className="yt-fields" aria-hidden="true">
              {yt.previewFields.map((f, i) => (
                <div key={f} className={i < 2 ? "yt-field" : i === yt.previewFields.length - 1 ? "yt-field wide text" : "yt-field wide"}>
                  <span>{f}</span><i />
                </div>
              ))}
            </div>
            <div className="yt-load">
              <button type="button" className="btn primary" onClick={() => setLoad(true)}>{yt.consentButton}</button>
            </div>
          </div>
          <p className="yt-note">{yt.consentText} <Link href={yt.privacyHref}>{yt.privacyLabel}</Link>.</p>
          {fallback}
        </div>
      )}
      {state === "loading" && <p className="yt-status" role="status">{yt.loading}</p>}
      {state === "error" && <div className="ok error" role="alert">{yt.error} {fallback}</div>}
      <div ref={box} className={state === "ready" ? "yt-box ready" : "yt-box"} />
    </div>
  );
}
