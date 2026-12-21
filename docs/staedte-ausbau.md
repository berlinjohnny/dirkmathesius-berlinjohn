# Städte-Ausbau dirkmathesius.de — Plan (21.12.2026)

Auftrag John (21.12.2026, nach dem Treffen mit Dirk): Dirk soll in weiteren
Großstädten gefunden werden, Schwerpunkt B2B, dazu B2C. Anreise wird im Angebot
**individuell und pauschal** berechnet. Dirk sitzt in Berlin und reist an.

Nur die offizielle Seite (www.dirkmathesius.de). Die Fanpage bekommt nichts davon.
Klientenfläche: Bauen, PR und Local-Link frei, **Deploy nur auf Johns Wort**.

## 1. Was gemessen ist und was nicht

**Gemessen (Search Console www, 20.09.–19.12.2026, aus Kybís Präsentation):**
668 Impressionen (+138 %), 38 Klicks (+58 %), Position 9,1. Klicks fast nur über den Namen.

| Suchbegriff | Position | Einblendungen |
|---|---|---|
| charakterportrait berlin | 18,8 | 63 |
| sportfotograf berlin | 13,8 | 10 |
| konzertfotografie berlin | 10,0 | 9 |
| people fotograf berlin | 15,2 | 6 |

→ Die Nachfrage für die zwei Berlin-Seiten ist **belegt**. Für Städte außerhalb
Berlins gibt es **keine eigene GSC-Zahl**: die Seite hat dort nie existiert.

**Ahrefs** (Keywords Explorer, GSC-Anbindung): im Konto „Insufficient plan“ — keine
Suchvolumina abrufbar. **Es werden daher keine Volumina genannt.**

**Ersatz-Beleg: Autovervollständigung** (Google Suggest, hl=de, gl=de bzw. at/ch,
21.12.2026, 13 Städte × 12 Leistungen). Ein Vorschlag heißt: *wird gesucht*.
Er heißt **nicht**, wie oft. Rohdaten + Skript: `docs/staedte-ausbau-rohdaten/`.
Ranking der Belege: `businessfotograf <stadt>` liefert in **allen** Städten
Vorschläge (Nürnberg nur 1 Vorschlag; Stuttgart nur „-fotografie/-foto“, nicht „-fotograf“).

## 2. Beleg je Leistung (Anzahl Städte von 13 mit mindestens einem Vorschlag)

| Leistung | Städte mit Vorschlag | Lesart |
|---|---|---|
| businessfotograf / -fotografie / -foto | 13 von 13 | **B2B-Kernbegriff, überall belegt** |
| werbefotograf / -fotografie | 12 von 13 (Berlin: 0) | B2B, belegt |
| produktfotograf / -fotografie | 13 von 13 (Berlin: nur „jobs“) | B2B, belegt, aber ohne Dirks Schwerpunkt |
| industriefotograf / -fotografie | 10 von 13 (ohne Hamburg, Wien, Nürnberg) | B2B, Dirk hat Industrie-Arbeiten (Eurovia u. a.) |
| eventfotograf | 12 von 13 | B2B, ein Vorschlag je Stadt |
| sportfotograf | 13 von 13 | **Achtung:** endet fast überall auf marathon / hyrox / mammutmarsch = Läufer, die ihre Teilnehmerfotos suchen. Das ist **nicht** Dirks B2B-Leistung (Marken, Magazine, Verbände). Nicht als B2B-Beleg zählen. |
| konzertfotograf | 4 von 13 (Berlin, Hamburg, München, Wien) | schwach |
| charakterportrait | **0 von 13**, auch Berlin | nur GSC trägt die Berlin-Seite. **Keine Stadtvarianten bauen.** |
| reportagefotograf / imagefotograf | 2 bzw. 1 von 13 | zu schwach |
| hochzeitsfotograf (B2C) | 13 von 13, je ≥5 Vorschläge | B2C-Nachfrage stark, Wettbewerb ebenso; **zweite Welle** |

## 3. Städte-Reihenfolge

Maßstab: Größe des B2B-Markts, Belege (Abschnitt 2), Anreise (OSRM-Straßenkilometer ab
Berlin, gemessen), echte Bezüge in Dirks Portfolio.

| Staffel | Stadt | km ab Berlin | Portfolio-Bezug (aus den Bild-Metadaten) |
|---|---|---|---|
| **1 (gebaut)** | Hamburg | 290 | viele: Flying Steps im Hafen, Red Bull Sound Clash, Eurovia Rollbahn Flughafen, Physiogel/Dyson-Kampagnen |
| **1 (gebaut)** | München | 585 | 1 Bild: Macklemore & Ryan Lewis, Olympiastadion (Red Bull) |
| **1 (gebaut)** | Frankfurt am Main | 546 | keiner |
| **1 (gebaut)** | Köln | 574 | keiner |
| **1 (gebaut)** | Düsseldorf | 572 | keiner |
| 2 | Leipzig (189), Dresden (191), Hannover (290) | | keiner. **Nahe, daher billige Anreise** — Vorschlag: Leipzig/Dresden **vor** Stuttgart/Nürnberg ziehen |
| 3 | Stuttgart (634), Nürnberg (438) | | keiner |
| 4 | Wien (678), Zürich (857; „Zürich“ in ss-Schreibweise) | | keiner; AT/CH-Belege vorhanden (gl=at/ch) |

Wo kein Portfolio-Bezug besteht, steht auf der Seite **kein** Einsatz in der Stadt.
Das Drittel Eigenanteil kommt dort aus Branchen, Messen/Anlässen, Anreise und FAQ.

## 4. Seitenaufbau (alle Stadtseiten)

Flache URL `businessfotograf-<stadt>.html` (keine Ordner → keine Slash-Dubletten wie bei
jim-john). Titel ≤ 60, Beschreibung ≤ 155, Canonical auf www, `Service` + `FAQPage` +
`BreadcrumbList`. **Kein** LocalBusiness, **keine** Adresse in der Zielstadt (Dirk sitzt in
Berlin; `areaServed` = Stadt, Anbieter = Person Dirk Mathesius, Berlin).

Baustein-Reihenfolge: Leistungen (kurz, gemeinsam) → **Branchen und Anlässe in der Stadt**
→ **Arbeiten, die zur Stadt passen** (nur echte, mit echtem Aufnahmeort in der Bildzeile)
→ **Anreise** (Wortlaut s. u.) → **FAQ mit stadtspezifischen Fragen** → Nachbarstädte + Übersicht.

**Anreise-Satz (Johns Wort), wörtlich auf jeder Stadtseite:**
> Dirk arbeitet von Berlin aus und reist zu dir nach <Stadt>. Die Anreise wird im Angebot individuell und pauschal berechnet.

Keine Preise, kein „ab … €“, keine Telefonnummer, kein neues Formular
(CTA → `/info.html#kontakt`).

**Eigenanteil-Riegel:** Test `src/test/staedte-riegel.test.ts` — Wörter, die nur auf *dieser*
Stadtseite vorkommen, ≥ ⅓ des Hauptteils. Dazu: Titel/Beschreibung-Längen, Anreise-Satz,
keine Ziffernfolge wie eine Nummer, kein „€“, kein „Referenz“-Versprechen.

## 5. Die zwei Berlin-Seiten (zuerst)

* `/charakterportrait-berlin.html` — Begriff mit GSC-Beleg (63 Impr., Pos. 18,8).
* `/sportfotograf-berlin.html` — Begriff mit GSC-Beleg (Pos. 13,8). Richtet sich an
  Marken, Magazine, Verbände (nicht an Läufer).

**Kannibalisierung:** Für diese Begriffe rankt heute vermutlich `/folks.html` bzw. `/sport.html`.
Die neuen Seiten haben eine eigene Absicht (Leistung, Ablauf, FAQ, Anreise), verlinken
auf die Galerie und werden von ihr verlinkt. Titel von folks/sport bleiben unverändert.
**Messpunkt nach 4–6 Wochen** (ab Deploy): Position und Impressionen beider Begriffe, je
Seite getrennt. Zeigt sich Kannibalisierung (zwei URLs im Wechsel), Canonical/Links prüfen.

## 6. Technik / Betrieb

* Nur Generator (`scripts/build-portfolio-manifest.mjs`, Zweig `!IS_FANPAGE`) + Daten in
  `scripts/staedte-daten.mjs`. Das eingecheckte `public/` bleibt der Fanpage-Stand.
* Im Fanpage-Lauf löscht der Generator die Stadtdateien; `deploy-ionos.sh` räumt nach dem
  Deploy auf (`restore()`), damit nichts auf die Fanpage wandert.
* Sitemap, `llms.txt` und die Übersicht `/einsatzorte.html` nur in der offiziellen Variante.
  Fußzeilen-Link „Einsatzorte“ ebenfalls nur dort.

## 7. Nicht jetzt / offen für John

* **B2C (Hochzeit, Portrait) je Stadt:** Nachfrage stark, aber der Wettbewerb auch; eigene
  Welle nach 4–6 Wochen Messung der Staffel 1.
* **GSC-Export je Stadt** (Kybí/John): erst nach Deploy aussagekräftig.
* Ahrefs-Plan oder Google-Ads-Keyword-Planer (Kybí) würde echte Volumina liefern.
* Wien/Zürich: Schreibweise Zürich/ss, andere Preis-/Rechtslage nicht berührt.
