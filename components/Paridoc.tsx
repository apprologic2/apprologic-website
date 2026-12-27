import type { PartnerProduct } from "@/content/site";

/**
 * Absprung zu Paridoc (eigenes Produkt mit eigener Webseite).
 * Texte und Link: paridoc in content/site.ts. Verwendet auf der Startseite (Abschnitt),
 * im Menü „Unternehmen“ (Header, MobileNav) und in der Fußzeile.
 */

/** Pfeil für Links nach außen, mit Hinweis für Screenreader */
export function ExternalIcon({ label }: { label: string }) {
  return (
    <>
      <svg className="ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 3h8v8M13 3 3 13" />
      </svg>
      <span className="sr">{label}</span>
    </>
  );
}

/** Bildzeichen aus dem Paridoc-Logo (ohne Schriftzug) */
export function ParidocMark() {
  return (
    <svg viewBox="0 0 89 86" aria-hidden="true">
      <path d="M4 0H43L62 19V82Q62 86 58 86H4Q0 86 0 82V4Q0 0 4 0Z" fill="#315B4B" />
      <path d="M43 0L62 19H43Z" fill="#28473B" />
      <rect x="13" y="33" width="70" height="9" rx="4.5" fill="#82C2A6" />
      <rect x="13" y="50" width="53" height="9" rx="4.5" fill="#82C2A6" />
      <rect x="13" y="67" width="76" height="9" rx="4.5" fill="#B9633E" />
    </svg>
  );
}

export default function ParidocSection({ product }: { product: PartnerProduct }) {
  const { logo, graphic } = product;
  return (
    <section className="paridoc" aria-labelledby="paridoc-titel">
      <div className="wrap">
        <div>
          <p className="pari-eyebrow">{product.eyebrow}</p>
          <div className="pari-brand">
            <img src={logo.src} alt={product.name} width={logo.width} height={logo.height} />
            <span>{product.poweredBy}</span>
          </div>
          <h2 id="paridoc-titel">{product.title}</h2>
          <p className="pari-text">{product.text}</p>
          <a className="pari-btn" href={product.href} target="_blank" rel="noopener">
            {product.linkLabel} <ExternalIcon label={product.newTab} />
          </a>
        </div>
        {/* Schmuckgrafik: aus dem PDF wird strukturiertes HTML */}
        <div className="pari-graphic" aria-hidden="true">
          <div className="pari-pdf">
            <b>{graphic.before}</b>
            <i className="head" /><i /><i /><i className="short" /><i className="pic" /><i /><i /><i className="short" />
          </div>
          <div className="pari-html">
            <b>{graphic.after}</b>
            {graphic.parts.map((part) => <span key={part}>{part}<i /></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
