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
 * vorher wird keine Verbindung zu YouTrack oder Google aufgebaut.
 * Ohne JavaScript oder wenn das Script nicht lädt, stehen direkter Link und E-Mail-Adresse da.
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

  const formUrl = `${yt.url}/form/${yt.id}`;
  const fallback = (
    <p className="yt-fallback">
      {yt.fallback}{" "}
      <a href={formUrl} target="_blank" rel="noopener">{yt.directLink}</a> · {mail}
    </p>
  );

  return (
    <div className="yt-form">
      {!load && (
        <div className="yt-consent">
          <p>{yt.consentText} <Link href={yt.privacyHref}>{yt.privacyLabel}</Link>.</p>
          <button type="button" className="btn primary" onClick={() => setLoad(true)}>{yt.consentButton}</button>
          {fallback}
        </div>
      )}
      {state === "loading" && <p className="yt-status" role="status">{yt.loading}</p>}
      {state === "error" && <div className="ok error" role="alert">{yt.error} {fallback}</div>}
      <div ref={box} className={state === "ready" ? "yt-box ready" : "yt-box"} />
    </div>
  );
}
