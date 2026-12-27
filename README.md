# apprologic.de – Webseite

Next.js-Projekt für die neue ApproLogic-Webseite. Alle Texte liegen als Markdown-Dateien in `content/pages`, die Seitenstruktur in `content/site.ts`. Der Build erzeugt statische HTML-Dateien, die auf jedem Webserver laufen.

## Texte ändern

| Was | Wo |
| --- | --- |
| Text einer Seite | `content/pages/<pfad>.md` – Dateipfad = URL, z. B. `content/pages/funktionen/wartung.md` → `/funktionen/wartung/` |
| Startseite | `content/pages/index.md` |
| Titel, Einleitung, Brotkrumen, Vor/Zurück | Frontmatter oben in der jeweiligen `.md`-Datei |
| Hauptnavigation, Untermenüs, Fußzeile | `content/site.ts` |
| Adresse, Telefon, E-Mail, CTA-Beschriftung | `content/site.ts` (`site`) |
| Support-Hotline, Support-E-Mail, Produkte im Support-Formular | `content/site.ts` (`support`) |
| Hinweisleiste auf der Startseite (`null` = aus) | `content/site.ts` (`homeNotice`) |
| Paridoc: Abschnitt am Ende der Startseite, Eintrag im Menü „Unternehmen“ und in der Fußzeile (Texte, Link; `null` = aus) | `content/site.ts` (`paridoc`), Logo in `public/bilder/paridoc-logo.svg` |

### Frontmatter einer Seite

```yaml
---
title: "Überschrift der Seite (H1)"
seoTitle: "Kurzer Titel für Google und Browser-Tab"   # optional, höchstens ca. 45 Zeichen; " | ApproLogic" kommt dazu. Ohne seoTitle wird title genommen
eyebrow: "Kleine Zeile über der Überschrift"       # optional
lead: "Einleitungstext unter der Überschrift"       # optional, dient auch als Meta-Beschreibung
description: "Eigene Meta-Beschreibung"             # empfohlen, höchstens ca. 160 Zeichen
section: "funktionen"                                # markiert den aktiven Hauptmenüpunkt
heroImage: { src: "/bilder/ki-assistent.svg", alt: "Bildbeschreibung" }   # optional: Bild rechts neben der Überschrift
supportBox: true                                                         # optional: Kontaktbox mit Support-Hotline neben der Überschrift (Daten: support in content/site.ts)
layout: "text"                                                           # optional: reine Textseite (Impressum, Datenschutz) ohne Flächenwechsel
breadcrumbs: [{ label: "Funktionen", href: "/funktionen/" }, { label: "Wartung", href: "" }]
prev: { label: "Serviceanfragen", href: "/funktionen/serviceanfragen/" }   # optional
next: { label: "Ersatzteile", href: "/funktionen/ersatzteile/" }           # optional
---
```

### Eigene Blöcke im Markdown

Neben normalem Markdown (Überschriften `##`, Listen, Tabellen, Links) gibt es diese Blöcke als Code-Fences:

````markdown
```tiles
Titel der ersten Kachel
Text der Kachel, beliebig lang.
-> /funktionen/ Linktext           (optional: macht die Kachel klickbar)

Titel der zweiten Kachel
Text.
```

```numbers
−20 % | Erläuterung zur Zahl
−30 % | Erläuterung zur Zahl
```

```cta
Überschrift des Abschlussblocks
Optionaler Text.
-> /kontakt/ Demo anfragen          (erster Link = primärer Button)
-> /funktionen/ Funktionen ansehen
```

```image
/bilder/datei.svg                  (optional: Pfad zu einer Datei in public/, dahinter optional "logos" für eine Logoleiste)
Beschreibung des Bildes             (Alt-Text; ohne Pfad erscheint ein Platzhalter)
```

```video
/video/datei.mp4 /video/datei.jpg   (MP4 in public/, dahinter optional ein Vorschaubild)
Beschreibung des Videos             (für Screenreader; die Datei lädt erst beim Klick auf Abspielen)
```

```form
```

```form
support                            (Formular für Problemmeldungen statt der Demo-Anfrage)
```

```youtrack
```                                (YouTrack-Online-Formular „Problem melden“, siehe unten)
````

### YouTrack-Formular „Problem melden“

Auf `/unternehmen/dimetis-support/` steht das Online-Formular des YouTrack-Helpdesk-Projekts BOSS Support (BS). YouTrack legt daraus ein Ticket an, mit dem Anfragenden als Meldendem, und schickt ihm die Eingangsbestätigung. Felder, Überschrift, Einleitung und Dankesseite werden in YouTrack gepflegt, nicht hier.

- Einstellungen in `youtrackForm` in `content/site.ts`: Formular-ID, YouTrack-Adresse und die Texte auf der Webseite.
- `consent: true` (Zwei-Klick-Lösung): Das Formular lädt erst nach Klick auf „Formular laden“. Vorher besteht keine Verbindung zu JetBrains oder Google. Mit `false` lädt es sofort.
- Beim Laden werden kontaktiert: `apprologic.myjetbrains.com` (YouTrack Cloud), `www.recaptcha.net`, `www.gstatic.com`, `fonts.gstatic.com` (Google reCAPTCHA). Diese Domains braucht eine spätere Content Security Policy und die Datenschutzerklärung.
- In YouTrack freigegebene Domains: `apprologic.de`, `www.apprologic.de`, `localhost:3000`. Andere Ports oder Vorschau-Domains funktionieren nicht.
- YouTrack begrenzt Formular und Dankesseite auf 434 px; `app/globals.css` zieht beide auf volle Breite. Die Regel für die Dankesseite hängt am Klassen-Präfix `confirmation__` von YouTrack.
- Testmeldungen erzeugen echte Tickets und E-Mails. Als Absender nie `boss-support@apprologic.de` verwenden (Mailschleife).

### E-Mail-Adressen

E-Mail-Adressen erscheinen auf der Seite über `components/MailLink.tsx`: Im HTML steht nur `name [at] domain` ohne Link, erst der Browser setzt Adresse und `mailto:`-Link zusammen (Schutz vor Adress-Sammlern). `mailto:`-Links und bloße Adressen in Markdown laufen automatisch darüber. Die strukturierten Daten enthalten deshalb keine E-Mail-Adresse.

## Entwickeln und bauen

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statischer Export nach ./out
npm.cmd run dev  
```

Der Inhalt von `out/` wird auf den Webserver kopiert. Interne Links enden mit `/` (`trailingSlash`), damit die Ordnerstruktur ohne Rewrites funktioniert.

## Suchmaschinen (SEO)

Bereits eingebaut, ohne weiteres Zutun bei jedem Build:

- Titel und Beschreibung je Seite aus dem Frontmatter (`seoTitle`, `description`), Canonical-Link auf `https://www.apprologic.de` (`site.url` in `content/site.ts`)
- `sitemap.xml` und `robots.txt` (aus allen Seiten in `content/pages`)
- Vorschau beim Teilen (Open Graph, Twitter Card) mit `public/vorschau.png` (1200 × 630). Vorlage: `assets/vorschau.svg`; nach Änderungen neu als PNG exportieren
- Strukturierte Daten (JSON-LD) in `components/StructuredData.tsx`: Unternehmen und Brotkrümel auf jeder Seite, das Produkt auf Start- und Produktseite
- Deutsche Fehlerseite `404.html` (Texte in `content/site.ts`, `notFoundPage`), von Suchmaschinen ausgeschlossen

## Nach dem Livegang

1. **Weiterleitungen einrichten:** `http://` und `apprologic.de` ohne www per 301 auf `https://www.apprologic.de`, siehe [server/nginx-weiterleitungen.conf](server/nginx-weiterleitungen.conf). Prüfen: `curl -sI http://apprologic.de/produkt/ | grep -i location` muss `https://www.apprologic.de/produkt/` zeigen.
2. **Fehlerseite ausliefern:** In nginx im Server-Block `error_page 404 /404.html;` setzen, damit unbekannte Adressen die deutsche Fehlerseite mit Status 404 zeigen.
3. **Google Search Console:** Unter https://search.google.com/search-console die Property `https://www.apprologic.de` (oder die Domain `apprologic.de`) anlegen und per DNS-Eintrag bestätigen. Unter *Sitemaps* `https://www.apprologic.de/sitemap.xml` einreichen. Start- und Produktseite unter *URL-Prüfung* einmal zur Indexierung anfordern.
4. **Bing Webmaster Tools:** https://www.bing.com/webmasters, Website aus der Search Console importieren (deckt auch DuckDuckGo und Ecosia ab).
5. **Prüfen:** Strukturierte Daten mit https://search.google.com/test/rich-results, Vorschaubild mit dem LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/).
6. **Alte Adressen umleiten:** Hatte die bisherige Webseite andere Seitenadressen, die von außen verlinkt sind (aus Google oder von Partnerseiten), diese per 301 auf die passende neue Seite umleiten. Die Search Console zeigt nach einigen Tagen unter *Seiten* die nicht gefundenen Adressen.