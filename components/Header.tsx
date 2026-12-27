import Link from "next/link";
import { navigation, site } from "@/content/site";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import { ExternalIcon, ParidocMark } from "./Paridoc";

export default function Header({ activeSection }: { activeSection?: string }) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label={site.name}>
          <Logo />
        </Link>
        <nav className="main-nav" aria-label="Hauptnavigation">
          {navigation.map((sec) => (
            <div key={sec.slug}>
              <Link href={`/${sec.slug}/`} className={activeSection === sec.slug ? "active" : undefined}>
                {sec.label}
                {sec.children && <i className="caret" aria-hidden="true" />}
              </Link>
              {sec.children && (
                <div className="drop">
                  {sec.children.map((c) => (
                    <Link key={c.slug} href={`/${c.slug}/`}>
                      {c.label}
                      {c.description && <small>{c.description}</small>}
                    </Link>
                  ))}
                  {sec.product && (
                    <>
                      <p className="drop-title">{sec.product.menuTitle}</p>
                      <a className="drop-product" href={sec.product.href} target="_blank" rel="noopener">
                        <ParidocMark />
                        <span>
                          {sec.product.name} <ExternalIcon label={sec.product.newTab} />
                          <small>{sec.product.menuDescription}</small>
                        </span>
                      </a>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link className="cta" href={site.cta.href}>{site.cta.label}</Link>
        <MobileNav />
      </div>
    </header>
  );
}
