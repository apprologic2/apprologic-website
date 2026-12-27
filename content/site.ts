/**
 * Struktur der Webseite: Hauptnavigation, Untermenüs, Fußzeile.
 * Die Slugs verweisen auf Dateien in content/pages/<slug>.md
 * (Unterseiten liegen in Unterordnern, z. B. content/pages/funktionen/dokumentation-ki.md).
 */
export type NavItem = { slug: string; label: string; description?: string };
export type NavSection = { slug: string; label: string; children?: NavItem[]; product?: PartnerProduct | null };

/** Weiteres Produkt mit eigener Webseite (Absprung nach außen, öffnet in neuem Tab) */
export type PartnerProduct = {
  name: string;
  href: string;
  logo: { src: string; width: number; height: number };
  poweredBy: string;
  menuTitle: string;       // Zwischenüberschrift im Menü
  footerTitle: string;     // Überschrift in der Fußzeile
  menuDescription: string; // Kurzbeschreibung im Menü
  eyebrow: string;
  title: string;
  text: string;
  linkLabel: string;
  newTab: string;          // Hinweis für Screenreader am Absprung
  graphic: { before: string; after: string; parts: string[] }; // Beschriftung der Grafik auf der Startseite
};

export const site = {
  name: "ApproLogic",
  product: "Service Pacemaker",
  cta: { label: "Demo anfragen", href: "/kontakt/" },
  address: ["ApproLogic GmbH", "Ostparkstraße 11", "60314 Frankfurt am Main"],
  phone: "+49 69 90435820",
  email: "info@apprologic.de",
  // Titel der Startseite (höchstens ca. 60 Zeichen, damit Google ihn nicht abschneidet); andere Seiten: seoTitle + " | ApproLogic"
  homeTitle: "Service Pacemaker: After-Sales-Plattform für Maschinenbauer",
  url: "https://www.apprologic.de", // Adresse der Webseite ohne Schrägstrich am Ende; für Sitemap, robots.txt und Canonical-Links
  // Vorschaubild beim Teilen (LinkedIn, Teams, WhatsApp …), 1200 × 630, Vorlage in assets/vorschau.svg
  shareImage: { src: "/vorschau.png", alt: "Service Pacemaker – die After-Sales-Plattform für den Maschinenbau" },
  logoPng: "/logo-512.png", // für die strukturierten Daten (Google)
  foundingYear: "2006",
  // Beschreibung des Produkts für die strukturierten Daten (Google)
  productDescription: "After-Sales-Plattform und Kundenportal für den Maschinenbau: Dokumentation mit KI-Assistent, Serviceanfragen mit Ticketsystem, Wartung, Ersatzteile, IoT-Integration und Reporting rund um jede installierte Maschine.",
};

// Support für die BOSS-Produkte der Dimetis GmbH: Kontaktbox (Frontmatter supportBox) und Formular (```form support) auf /unternehmen/dimetis-support/
export const support = {
  label: "Support-Hotline",
  phone: "+49 69 90435820",
  email: "boss-support@apprologic.de", // nur Anzeige; den Empfänger der Formular-Mails legt SUPPORT_MAIL_TO in server/kontaktformular.mjs fest
  form: {
    productLabel: "Betroffenes Produkt",
    productPlaceholder: "Bitte wählen",
    products: ["BOSS Schedule", "BOSS Media Exchange"],
    messageLabel: "Problembeschreibung",
    submit: "Problem melden",
    success: "Vielen Dank. Ihre Meldung ist bei uns eingegangen, wir melden uns bei Ihnen.",
  },
};

// Hinweisleiste auf der Startseite, direkt unter der Kopfzeile. Zum Abschalten auf null setzen.
export const homeNotice: { title: string; text: string; href: string; linkLabel: string } | null = {
  title: "BOSS Schedule und BOSS Media Exchange:",
  text: "Wartung ab 01.01.2027 exklusiv durch ApproLogic",
  href: "/unternehmen/dimetis-support/",
  linkLabel: "Zum Support",
};

// Paridoc: eigenes Thema neben dem Service Pacemaker, mit eigener Webseite. Erscheint als Abschnitt am Ende der Startseite,
// im Menü „Unternehmen“ und in der Fußzeile. Zum Abschalten auf null setzen (alle drei Stellen verschwinden).
export const paridoc: PartnerProduct | null = {
  name: "Paridoc",
  href: "https://paridoc.de/de/",
  logo: { src: "/bilder/paridoc-logo.svg", width: 408, height: 86 },
  poweredBy: "powered by ApproLogic",
  menuTitle: "Weiteres Produkt",
  footerTitle: "Weiteres Produkt",
  menuDescription: "Barrierefreie PDFs für Ihre Website",
  eyebrow: "Ein weiteres Produkt von ApproLogic",
  title: "Jedes PDF auf Ihrer Website, für alle lesbar.",
  text: "Paridoc macht aus den PDFs auf Ihrer Website barrierefreies HTML nach WCAG 2.2 AA, für Screenreader, Zoom und jedes Gerät. Eine Zeile Code genügt: Ihre Dokumente und Links bleiben, wie sie sind. Für öffentliche Stellen und Unternehmen, für die EU-Recht Barrierefreiheit vorschreibt. In Deutschland exklusiv bei ApproLogic.",
  linkLabel: "Zur Paridoc-Webseite",
  newTab: "(öffnet in neuem Tab)",
  graphic: { before: "PDF", after: "Barrierefreies HTML", parts: ["Überschrift", "Lesereihenfolge", "Tabelle", "Bildbeschreibung"] },
};

// Fehlerseite (404), wenn eine Adresse nicht existiert
export const notFoundPage = {
  title: "Diese Seite gibt es nicht.",
  lead: "Vielleicht hat sich die Adresse geändert, oder der Link ist veraltet. Hier geht es weiter:",
  links: [
    { href: "/", label: "Zur Startseite" },
    { href: "/funktionen/", label: "Alle Funktionen" },
    { href: "/kontakt/", label: "Kontakt und Demo" },
  ],
};

export const navigation: NavSection[] = [
  { slug: "produkt", label: "Produkt" },
  {
    slug: "funktionen",
    label: "Funktionen",
    children: [
      { slug: "funktionen/onboarding", label: "Onboarding und Registrierung", description: "Einladung, Aktivierung, Kollegen einladen" },
      { slug: "funktionen/installierte-basis", label: "Installierte Basis (Maschinenliste)", description: "Maschinenliste, Registrierung, digitale Akte" },
      { slug: "funktionen/dokumentation-ki", label: "Dokumentation und KI-Assistent", description: "Handbücher je Maschine, KI-Assistent mit Quellen" },
      { slug: "funktionen/suche", label: "Globale Suche über alle Daten", description: "Volltext, unscharfe Suche und KI in einem Feld" },
      { slug: "funktionen/serviceanfragen", label: "Serviceanfragen und Kommunikation", description: "Assistent, Routing, Chat am Vorgang" },
      { slug: "funktionen/wartung", label: "Wartung und Checklisten", description: "Fällige Wartungen, Nachweis ins ERP" },
      { slug: "funktionen/ersatzteile", label: "Ersatzteile und Warenkorb", description: "Explosionszeichnung, Webshop-Übergabe" },
      { slug: "funktionen/iot-integration", label: "IoT-Integration", description: "Maschinenstatus aus Ihrer IoT-Plattform" },
      { slug: "funktionen/reporting", label: "Reporting", description: "Kennzahlen und Dashboards für die Serviceleitung" },
      { slug: "funktionen/individualentwicklung", label: "Individualentwicklung", description: "Plantafel, Bluetooth und mehr" },
    ],
  },
  {
    slug: "fuer-wen",
    label: "Für wen",
    children: [
      { slug: "fuer-wen/hersteller", label: "Für Hersteller", description: "Ihr Service wird zur Plattform" },
      { slug: "fuer-wen/haendler-servicepartner", label: "Für Händler und Servicepartner", description: "Ihr Partnernetz im selben Portal" },
      { slug: "fuer-wen/endkunden", label: "Für Endkunden", description: "Self-Service für Ihre Kunden" },
    ],
  },
  {
    slug: "integration",
    label: "Integration und Betrieb",
    children: [
      { slug: "integration/schnittstellen", label: "Schnittstellen", description: "SAP, ERP, Webshop, Teilekatalog" },
      { slug: "integration/betrieb-sicherheit", label: "Betrieb, Sicherheit und Managed Services", description: "Deutsche Rechenzentren, Updates, Support" },
    ],
  },
  {
    slug: "unternehmen",
    label: "Unternehmen",
    children: [
      { slug: "unternehmen/ueber-uns", label: "Über ApproLogic" },
      { slug: "kontakt", label: "Kontakt" },
      { slug: "unternehmen/dimetis-support", label: "Dimetis Support" },
    ],
    product: paridoc,
  },
];

export const footerColumns: { title: string; links: NavItem[]; product?: PartnerProduct | null }[] = [
  { title: "Produkt", links: [{ slug: "produkt", label: "So funktioniert es" }, { slug: "funktionen", label: "Funktionen" }, { slug: "fuer-wen", label: "Für wen" }] },
  { title: "Funktionen", links: navigation[1].children! },
  { title: "Integration", links: navigation[3].children! },
  { title: "Unternehmen", links: [{ slug: "unternehmen/ueber-uns", label: "Über ApproLogic" }, { slug: "kontakt", label: "Kontakt" }, { slug: "unternehmen/dimetis-support", label: "Dimetis Support" }], product: paridoc },
  { title: "Rechtliches", links: [{ slug: "impressum", label: "Impressum" }, { slug: "datenschutz", label: "Datenschutzerklärung" }] },
];

// Ersatz für das @ in E-Mail-Adressen, bis der Browser den Link zusammensetzt (Schutz vor Adress-Sammlern, siehe components/MailLink.tsx)
export const mailAt = " [at] ";

// YouTrack-Online-Formular „Problem melden“ (Projekt BOSS Support), Block ```youtrack in Markdown.
// Das Formular selbst (Felder, Überschrift, Einleitung, Dankesseite) wird in YouTrack gepflegt.
export const youtrackForm = {
  id: "b9a26ea9-2c7b-4075-90c6-69722ee037e5",
  url: "https://apprologic.myjetbrains.com/youtrack",
  theme: "light",
  lang: "de",
  // true: Formular lädt erst nach Klick auf den Button (Einwilligung, Zwei-Klick-Lösung).
  // false: Formular lädt sofort beim Aufruf der Seite.
  consent: true,
  // Karte, die vor dem Laden zeigt, dass hier ein Formular wartet. previewFields sind nur angedeutet (nicht ausfüllbar).
  title: "Problem melden",
  intro: "Beschreiben Sie Ihr Anliegen zu BOSS Schedule oder BOSS Media Exchange. Ihre Meldung landet direkt in unserem Support-Team, und Sie erhalten eine Bestätigung per E-Mail.",
  previewFields: ["Name", "E-Mail-Adresse", "Betreff", "Beschreibung des Problems"],
  consentText: "Das Formular wird von YouTrack (JetBrains) bereitgestellt und nutzt Google reCAPTCHA. Erst wenn Sie es laden, werden Daten an diese Dienste übertragen. Mehr dazu in der",
  privacyLabel: "Datenschutzerklärung",
  privacyHref: "/datenschutz/",
  consentButton: "Formular laden",
  loading: "Formular wird geladen …",
  error: "Das Formular konnte nicht geladen werden.",
  fallback: "Sie können uns auch schreiben:",
};
