import Link from "next/link";
import { footerColumns, site } from "@/content/site";
import Logo from "./Logo";
import MailLink from "./MailLink";
import { ExternalIcon } from "./Paridoc";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div className="brand">
            <Link className="logo" href="/" aria-label={site.name}><Logo /></Link>
            <address>
              {site.address.map((line) => <span key={line}>{line}</span>)}
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              <MailLink email={site.email} />
            </address>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <b>{col.title}</b>
              {col.links.map((l) => (
                <Link key={l.slug} href={`/${l.slug}/`}>{l.label}</Link>
              ))}
              {col.product && (
                <>
                  <b className="more">{col.product.footerTitle}</b>
                  <a href={col.product.href} target="_blank" rel="noopener">{col.product.name} <ExternalIcon label={col.product.newTab} /></a>
                </>
              )}
            </div>
          ))}
        </div>
        <p className="legal">© {new Date().getFullYear()} {site.address[0]}</p>
      </div>
    </footer>
  );
}
