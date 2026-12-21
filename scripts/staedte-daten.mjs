// Städte-Ausbau (Johns Auftrag 21.12.2026) — Inhalte + Seitenbau, nur offizielle Domain.
// Plan + Nachfrage-Beleg: docs/staedte-ausbau.md
//
// Regeln (aus dem Plan, nicht aufweichen):
//  * Dirk sitzt in Berlin und reist an. KEIN Standort, KEIN Einsatz, KEINE Referenz in der
//    Zielstadt behaupten, die es nicht gibt. Bildunterschriften nennen den ECHTEN Aufnahmeort.
//  * Anreise-Satz wörtlich (ANREISE). Keine Preise, kein "ab … €", keine Telefonnummer.
//  * Stadtfakten (Branchen, Messen, Anlässe) sind Marktbeschreibung, keine Kundenliste.
//  * Mindestens ein Drittel des Hauptteils ist stadtspezifisch (Test: staedte-riegel.test.ts).

export const ANREISE = (ort) =>
  `Dirk arbeitet von Berlin aus und reist zu dir nach ${ort}. Die Anreise wird im Angebot individuell und pauschal berechnet.`;

// Staffel 1: Hamburg, München, Frankfurt, Köln, Düsseldorf. Staffel 2: Leipzig, Dresden, Hannover.
// Straßenkilometer ab Berlin: OSRM, gemessen 21.12.2026 (docs/staedte-ausbau-rohdaten/).
export const STAEDTE = [
  {
    slug: "hamburg", ort: "Hamburg", km: 290,
    title: "Businessfotograf Hamburg – Dirk Mathesius",
    desc: "Businessfotograf für Hamburg: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Hafen, Luftfahrt, Medien und Agenturen: Hamburg ist eine Stadt, in der Unternehmen viel zu zeigen haben — und viele Anlässe, es zu fotografieren. Dirk Mathesius fotografiert für Unternehmen in Hamburg, von Berlin aus.",
    branchen: [
      "Hamburg lebt vom Hafen und allem, was daran hängt: Reedereien, Logistik, Hafenbetriebe und Zulieferer. Dazu kommt die Luftfahrt mit Werk und Wartung rund um den Flughafen, eine dichte Medien- und Verlagslandschaft und eine der größten Agenturszenen Deutschlands. Für diese Branchen braucht es Bilder, die Arbeit zeigen, wie sie ist: Menschen in Schutzkleidung, Maschinen im Einsatz, Teams an ihrem Arbeitsplatz.",
      "Typische Anlässe für Unternehmensfotografie in Hamburg sind Imagekampagnen und Geschäftsberichte, Recruiting-Bilder für Fachkräfte, Portraits für Geschäftsführung und Vorstand, Produktbilder für den Vertrieb und Reportagen von Betriebsfesten und Jubiläen.",
    ],
    anlaesse: "Große Stadtereignisse wie der Hafengeburtstag und das Reeperbahn Festival setzen die Bühne für Marken und Veranstalter. Wer dort Kampagnenbilder, Backstage-Reportage oder Bildmaterial für die Pressearbeit braucht, kann Dirk früh in die Planung holen.",
    fit: "Aus Dirks Portfolio passt zu Hamburg ungewöhnlich viel — und zwar Arbeiten, die dort wirklich entstanden sind:",
    fitSchluss: "Die Bildunterschriften nennen jeweils den echten Aufnahmeort. Weitere Industrie- und Reportagearbeiten findest du in der Rubrik Reportage.",
    bilder: [
      ["breakdancer-flying-bach-Hafen-Hamburg.webp", "Hamburger Hafen: die Flying Steps für die Ankündigung ihrer Tour Flying Bach (Red Bull)"],
      ["Eurovia-team-Rollbahn-Flughafen-Hamburg-Plakat.webp", "Flughafen Hamburg, nachts auf der Rollbahn: Asphaltbau-Team für Eurovia Vinci"],
      ["Red-Bull-sound-clash-live-Hamburg.webp", "Red Bull Sound Clash, Hamburg: Übersicht über beide Bühnen und das Publikum"],
      ["Ruby-O-Fee-Portrait-Dyson-PR-Kampagne.webp", "Hamburg: Portrait der Schauspielerin Ruby O. Fee für eine Dyson-PR-Kampagne"],
    ],
    faq: [
      ["Hat Dirk Mathesius schon in Hamburg fotografiert?", "Ja, mehrfach: im Hamburger Hafen (Flying Steps, Red Bull), auf der Rollbahn des Hamburger Flughafens (Eurovia Vinci), beim Red Bull Sound Clash und für eine Dyson-Kampagne. Die Bilder siehst du oben mit ihrem jeweiligen Aufnahmeort."],
      ["Kann Dirk im Hafen oder am Flughafen fotografieren?", "Beides ist in seinem Portfolio belegt. Ob und unter welchen Auflagen auf einem konkreten Gelände fotografiert werden darf, klären Auftraggeber und Betreiber; das besprechen wir vorab im Briefing."],
    ],
    nachbarn: ["koeln", "duesseldorf"],
  },
  {
    slug: "muenchen", ort: "München", km: 585,
    title: "Businessfotograf München – Dirk Mathesius",
    desc: "Businessfotograf für München: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Automobil, Versicherung, Technologie und eine der wichtigsten Messestädte Europas: In München gibt es viel, was Unternehmen zeigen wollen. Dirk Mathesius fotografiert für Unternehmen in München, von Berlin aus.",
    branchen: [
      "München ist Sitz großer Automobil- und Versicherungskonzerne, von Technologie- und Luftfahrtunternehmen und einer starken Film- und Medienszene. Dazu kommt ein dichter Mittelstand aus Zulieferern, Software und Maschinenbau. Für diese Unternehmen zählt in der Bildsprache vor allem Präzision: sauber gesetztes Licht, klare Bildaufteilung und Menschen, die so aussehen, wie sie arbeiten.",
      "Gefragt sind in München häufig Portraits für Vorstand und Führungsebene, Employer-Branding-Bilder, Produkt- und Anlagenfotografie vor Ort und Reportagen von Konferenzen und Unternehmensanlässen.",
    ],
    anlaesse: "Die Messe München zieht mit Leitmessen wie der bauma (Baumaschinen), der ISPO (Sportbusiness), der electronica und der Expo Real (Immobilien) Aussteller aus aller Welt an. Wer dort auftritt, braucht vorab Produkt- und Teambilder und währenddessen Reportage vom Stand.",
    fit: "Aus Dirks Portfolio passt zu München zunächst vor allem die Branche, nicht der Ort. Ein einziges Bild entstand tatsächlich in München; die übrigen zeigen Auftraggeber und Themen, die in der Stadt eine große Rolle spielen:",
    fitSchluss: "Dirk hat unter anderem für BMW Motorrad, adidas und die Baubranche fotografiert. Ein Einsatz in München ist damit nicht behauptet — er wird erst durch deine Anfrage möglich.",
    bilder: [
      ["Maklemore-Ryan-Lewis-Olympia-Stadion-Muenchen.webp", "München, Olympiastadion: Macklemore & Ryan Lewis auf der Bühne (Red Bull)"],
      ["Polizeipräsidentin-Barbara-Slowik_BMW-Motorrad.webp", "Berlin: Portrait der Polizeipräsidentin Barbara Slowik für BMW Motorrad"],
      ["Asphalt-Baustelle-Werbung-Hauptverband-deutsche-Bauindustrie.webp", "Asphaltbaustelle für eine Kampagne des Hauptverbands der Deutschen Bauindustrie, Mittelformat"],
      ["John-Foerster-freerunner-Salto-Treppe-adidas.webp", "Athlet beim Salto für den adidas Global Lookbook Men’s Training"],
    ],
    faq: [
      ["Kann Dirk auf einer Messe in München fotografieren?", "Eine Messe kann der Anlass für einen Auftrag sein, etwa Standbilder vorab, Team-Portraits oder Reportage am Messetag. Welche Genehmigungen der Veranstalter verlangt, klären wir vorab im Briefing."],
      ["Hat Dirk schon in München gearbeitet?", "Ein Bild in seinem Portfolio entstand in München: das Konzert von Macklemore & Ryan Lewis im Olympiastadion für Red Bull. Alle anderen Arbeiten auf dieser Seite sind mit ihrem tatsächlichen Aufnahmeort beschriftet."],
    ],
    nachbarn: ["frankfurt", "hamburg"],
  },
  {
    slug: "frankfurt", ort: "Frankfurt am Main", km: 546,
    title: "Businessfotograf Frankfurt – Dirk Mathesius",
    desc: "Businessfotograf für Frankfurt am Main: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Banken, Messe, Flughafen und Pharma: Frankfurt am Main ist das Wirtschaftszentrum, in dem Auftreten zählt. Dirk Mathesius fotografiert für Unternehmen in Frankfurt, von Berlin aus.",
    branchen: [
      "Frankfurt ist Finanzplatz mit Banken, Börse und Beratungen, Standort des größten deutschen Flughafens und Zentrum einer Region, in der Chemie und Pharma stark vertreten sind. Dazu kommen Anwaltskanzleien, Wirtschaftsprüfer und ein großer Dienstleistungssektor. Das prägt die Bildsprache: zurückhaltend, hochwertig und glaubwürdig.",
      "Anlässe für Unternehmensfotografie sind hier vor allem Führungskräfte-Portraits für Website und Geschäftsbericht, Teamfotos für Kanzleien und Beratungen, Bilder aus Laboren und Produktionsstätten und Reportagen von Konferenzen und Jahrestreffen.",
    ],
    anlaesse: "Die Messe Frankfurt richtet mit der Buchmesse, der Ambiente, der Light + Building und der Automechanika Veranstaltungen mit internationalem Publikum aus. Ebenso setzt der Frankfurt Marathon jedes Jahr einen Termin für Marken und Veranstalter im Umfeld.",
    fit: "Ein Einsatz in Frankfurt ist in Dirks Portfolio nicht belegt, und diese Seite behauptet keinen. Gezeigt werden Arbeiten, die zu den Frankfurter Branchen passen, jeweils mit ihrem echten Aufnahmeort:",
    fitSchluss: "Dirk hat unter anderem für Bayer Schering Pharma und HELIOS Kliniken gearbeitet.",
    bilder: [
      ["Felix-Falk-Portrait-CEO-game-Verband.webp", "Portrait des Geschäftsführers eines Branchenverbands, Mittelformat (Hasselblad 501c)"],
      ["Juliane-Leupold:_Tinder-Managerin.webp", "Berlin: Portrait einer Managerin für eine PR-Kampagne"],
      ["Kieback-und-Peter-Elektronikerin-Wartung.webp", "Elektronikerin bei der Wartung, für eine PR-Kampagne von Kieback & Peter"],
      ["Meban-Fensterbau-Werk-Arbeiter.webp", "Mitarbeiter im Werk, Reportage für MEBAN Fensterbau"],
    ],
    faq: [
      ["Fotografiert Dirk auch Portraits für Banken und Kanzleien?", "Ja, Portraits für Geschäftsführung, Vorstand und Teams gehören zu seinen Aufträgen. Gearbeitet wird im Mittelformat bei dir vor Ort, im Büro, im Besprechungsraum oder an einem Ort, den ihr gemeinsam wählt."],
      ["Wie läuft ein Shooting in einem Hochhaus-Büro mit Sicherheitsvorgaben?", "Das klären wir vorab im Briefing: Zugang, Anmeldung am Empfang, Ausrüstung und Zeitfenster. Die Planung liegt bei Auftraggeber und Dirk gemeinsam."],
    ],
    nachbarn: ["koeln", "muenchen"],
  },
  {
    slug: "koeln", ort: "Köln", km: 574,
    title: "Businessfotograf Köln – Dirk Mathesius",
    desc: "Businessfotograf für Köln: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Medien, Versicherungen, Automobil und die Games-Messe: Köln ist ein Standort, an dem Sichtbarkeit zum Geschäft gehört. Dirk Mathesius fotografiert für Unternehmen in Köln, von Berlin aus.",
    branchen: [
      "In Köln sitzen große Fernseh- und Hörfunkanstalten, Produktionsfirmen, Versicherer, ein Automobilwerk und Chemieunternehmen. Dazu kommt die Games- und Digitalbranche rund um die gamescom. Hier gibt es viel Bedarf an Portraits von Menschen vor und hinter der Kamera: Moderation, Redaktion, Produktion, Geschäftsführung.",
      "Gefragt sind in Köln Portraits für Pressemappen und Websites, Backstage-Reportagen, Bilder für Kampagnen von Medienmarken, Teamfotos für Agenturen und Versicherer sowie Fotografie für Unternehmensveranstaltungen.",
    ],
    anlaesse: "Die Koelnmesse veranstaltet mit der gamescom, der Anuga und der imm cologne Messen, die jedes Jahr viele Aussteller und Fachbesucher binden. Dazu kommen Karneval und Stadtfeste als Rahmen für Marken-Aktionen.",
    fit: "In Dirks Portfolio gibt es keine Arbeit, die in Köln entstanden ist, und diese Seite behauptet keine. Zu Köln passen aber die Medien- und Games-Themen, die er fotografiert hat — hier mit ihrem echten Aufnahmeort:",
    fitSchluss: "Dirk hat unter anderem für MTV Viacom, Capital und audible gearbeitet. Das zeigt, wie er mit Medienmarken, Talenten und engen Zeitplänen umgeht.",
    bilder: [
      ["Felix-Falk-Portrait-CEO-game-Verband.webp", "Portrait des Geschäftsführers eines Games-Branchenverbands, Mittelformat (Hasselblad 501c)"],
      ["Laura-Karasek-Tonstudio-audible.webp", "Laura Karasek im Tonstudio, für audible"],
      ["Palina-Rojinski_Riccardo-Simonetti_30-Jahre-MAGNUM-ICE.webp", "Palina Rojinski und Riccardo Simonetti beim Event 30 Jahre Magnum Ice, Agentur COR Berlin"],
      ["Barbara-Schoeneberger-backstage-makeup-Wella.webp", "Barbara Schöneberger backstage, für eine wellaflex-PR-Kampagne"],
    ],
    faq: [
      ["Kann Dirk Talente und Prominente fotografieren?", "Ja, in seinem Portfolio finden sich Schauspielerinnen, Moderatoren und Musiker, meist im Auftrag von Marken und Agenturen. Zeitfenster und Abläufe sind dort oft eng; das ist Teil des Briefings."],
      ["Kann Dirk zur gamescom oder zu einer anderen Messe in Köln kommen?", "Eine Messe kann Anlass für Standbilder, Team-Portraits oder Reportage sein. Welche Akkreditierung der Veranstalter verlangt, klären wir vorab im Briefing."],
    ],
    nachbarn: ["duesseldorf", "frankfurt"],
  },
  {
    slug: "duesseldorf", ort: "Düsseldorf", km: 572,
    title: "Businessfotograf Düsseldorf – Dirk Mathesius",
    desc: "Businessfotograf für Düsseldorf: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Messe, Mode, Werbung und Konsumgüter: Düsseldorf ist eine Stadt der Marken. Dirk Mathesius fotografiert für Unternehmen in Düsseldorf, von Berlin aus.",
    branchen: [
      "Düsseldorf ist Standort großer Konsumgüter-, Telekommunikations- und Chemieunternehmen, Sitz zahlreicher Agenturen und Werbeunternehmen und ein bedeutender Handels- und Modeplatz. Dazu kommt der Medienhafen mit Architekturbüros, Kreativfirmen und Beratungen. Das verlangt eine Bildsprache, die Marke und Produkt tragen kann: sauberes Licht, präzise Inszenierung, klare Bildidee.",
      "Typische Anlässe sind Produkt- und Kampagnenbilder für Konsumgüter und Getränke, Lookbooks und Beauty-Strecken, Portraits von Führungskräften, Bilder für Agenturpräsentationen und Messebilder.",
    ],
    anlaesse: "Die Messe Düsseldorf zeigt mit der boot (Wassersport), der drupa (Druck), der MEDICA (Medizin) und der ProWein Branchen, die jeweils eigene Bildwelten brauchen: Produktaufnahmen vorab, Team-Portraits am Stand und Reportage am Messetag.",
    fit: "Auch für Düsseldorf gilt: kein Einsatz in der Stadt, aber ein Portfolio, das zu den Branchen passt, mit dem echten Aufnahmeort in der Bildzeile:",
    fitSchluss: "Dirk hat unter anderem für Wella, Gerolsteiner, Veltins und Jägermeister fotografiert, von Beauty über Getränke bis zur inszenierten Produktkampagne.",
    bilder: [
      ["Eva-Padberg_WELLA.webp", "Berlin: Eva Padberg für Wella, Bridge Studios (Agentur RPM PR)"],
      ["Gerolsteiner-Flaschenkreis-Fussball-Rasen-flat-lay.webp", "Gerolsteiner Wasserwoche: Flaschenkreis als Flat-lay, PR-Kampagne"],
      ["Veltins-Vplus-Flaschen-Strand-Party.webp", "Veltins V+: Produktinszenierung für eine PR-Kampagne"],
      ["Jaegermeister-PR-Kampagne-Eisblock.webp", "Jägermeister: Eisblock-Inszenierung für eine PR-Kampagne"],
    ],
    faq: [
      ["Macht Dirk Produktfotos für Kampagnen?", "Ja, Stills und Produktinszenierungen für Getränke, Konsumgüter und Beauty gehören zu seinem Portfolio. Je nach Aufgabe entstehen sie bei dir vor Ort oder an einem Ort, den ihr gemeinsam festlegt."],
      ["Kann Dirk zu einer Messe in Düsseldorf kommen?", "Eine Messe kann Anlass für Standbilder, Team-Portraits oder Reportage am Messetag sein. Wie viel der Veranstalter erlaubt, klären wir vorab im Briefing."],
    ],
    nachbarn: ["koeln", "frankfurt"],
  },
  {
    slug: "leipzig", ort: "Leipzig", km: 189,
    title: "Businessfotograf Leipzig – Dirk Mathesius",
    desc: "Businessfotograf für Leipzig: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Automobilwerke, Logistik-Drehkreuz, Medien und eine Messestadt mit Tradition: Leipzig wächst, und Unternehmen dort haben viel zu zeigen. Dirk Mathesius fotografiert für Unternehmen in Leipzig, von Berlin aus.",
    branchen: [
      "Leipzig ist Standort von Automobilwerken und ihren Zulieferern, hat rund um den Flughafen ein großes Logistik- und Frachtdrehkreuz und beheimatet Medienhäuser, Energieversorger und eine wachsende Gründerszene. Dazu kommen Universität, Forschungsinstitute und ein dichter Mittelstand aus Maschinenbau und Dienstleistung. Gefragt sind Bilder, die Abläufe und Menschen zeigen: Schichtteams, Hallen, Lager, Fuhrpark.",
      "Typische Anlässe sind Recruiting-Bilder für Fachkräfte in Produktion und Logistik, Portraits der Geschäftsführung, Bilder für Nachhaltigkeits- und Geschäftsberichte und Reportagen von Werkseröffnungen, Jubiläen und Betriebsfesten.",
    ],
    anlaesse: "Die Leipziger Messe ist mit der Leipziger Buchmesse, der denkmal und der Intec ein fester Termin für Verlage, Restauratoren und Industrie. Wer dort ausstellt, braucht vorab Produkt- und Teambilder und am Messetag Reportage vom Stand.",
    fit: "Ein Einsatz in Leipzig ist in Dirks Portfolio nicht belegt, und diese Seite behauptet keinen. Gezeigt werden Arbeiten aus Bau, Technik und Wartung, die zu den Leipziger Branchen passen, jeweils mit ihrem echten Aufnahmeort:",
    fitSchluss: "Diese Reportagen entstanden unter anderem für Eurovia Vinci und Kieback & Peter. Sie zeigen, wie Dirk in Werkstatt, Anlage und Baustelle arbeitet.",
    bilder: [
      ["Eurovia-Mechaniker-Werkastatt-Baumaschine.webp", "Mechaniker in der Werkstatt-Halle bei der Reparatur eines Asphalt-Fertigers, für Eurovia Vinci"],
      ["Eurovia-Asphaltbau-Autobahn-Drohne.webp", "Autobahnsanierung aus der Drohnenperspektive, für Eurovia Vinci"],
      ["Kieback-und-Peter-Elektronikerin-Wartung.webp", "Elektronikerin bei der Wartung einer Anlage, für eine PR-Kampagne von Kieback & Peter"],
      ["insituform-Baustelle-inline-tubing-Kanalsanierung.webp", "Kanalsanierung mit Kamera-Roboter, für insituform"],
    ],
    faq: [
      ["Kann Dirk zur Leipziger Messe kommen?", "Eine Messe kann der Anlass für einen Auftrag sein, etwa Standbilder vorab, Team-Portraits oder Reportage am Messetag. Welche Akkreditierung der Veranstalter verlangt, klären wir vorab im Briefing."],
      ["Fotografiert Dirk in Werkhallen und Logistikzentren?", "Arbeiten in Werkstatt, Werk und auf der Baustelle gehören zu seinem Portfolio. Zugang, Schutzkleidung und Sicherheitsunterweisung klären Auftraggeber und Dirk vorab im Briefing."],
    ],
    nachbarn: ["dresden", "hannover"],
  },
  {
    slug: "dresden", ort: "Dresden", km: 191,
    title: "Businessfotograf Dresden – Dirk Mathesius",
    desc: "Businessfotograf für Dresden: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Mikroelektronik, Forschung, Maschinenbau und eine weltbekannte Kulisse: Dresden verbindet Hightech und Kultur. Dirk Mathesius fotografiert für Unternehmen in Dresden, von Berlin aus.",
    branchen: [
      "Dresden ist ein Zentrum der Mikroelektronik und Halbleiterfertigung, dazu kommen Forschungsinstitute, die Technische Universität, Medizintechnik, Maschinen- und Anlagenbau und ein starker Tourismus. Hightech-Firmen brauchen Bilder, die Präzision zeigen und doch Menschen in den Mittelpunkt stellen: Fachkräfte am Arbeitsplatz, Teams in Laboren und Werkhallen, Portraits der Gründer und Geschäftsführung.",
      "Anlässe sind hier vor allem Employer-Branding für gesuchte Fachkräfte, Bilder für Fördermittel- und Forschungskommunikation, Portraits für Websites und Geschäftsberichte und Reportagen von Eröffnungen und Kongressen.",
    ],
    anlaesse: "Als Rahmen für Marken-Aktionen und Reportage dienen große Stadtereignisse wie der Dresdner Striezelmarkt und die Filmnächte am Elbufer. Dazu kommen Branchentreffen und Kongresse an Universität und Instituten.",
    fit: "Ein Einsatz in Dresden ist in Dirks Portfolio nicht belegt, und diese Seite behauptet keinen. Gezeigt werden Arbeiten aus Werk, Werkstatt und Unternehmensportrait, jeweils mit ihrem echten Aufnahmeort:",
    fitSchluss: "Diese Arbeiten entstanden unter anderem für MEBAN Fensterbau und die Stadtwerke Torgelow. Sie zeigen, wie Dirk Menschen an Maschinen und im Werk in Szene setzt.",
    bilder: [
      ["Meban-Fensterbau-Werk-Arbeiter.webp", "Neubrandenburg: Mitarbeiter an einer Maschine in der Werkhalle, Kampagne für MEBAN Fensterbau"],
      ["Stefan-Schewe_MEBAN.webp", "Neubrandenburg: Inhaber Stefan Schewe von MEBAN auf einem Steg am Tollensesee"],
      ["Schweissen-Arbeiter-Stadtwerke-Torgelow.webp", "Zwei Arbeiter beim Schweißen in der Werkstatt, Imagekampagne der Stadtwerke Torgelow"],
      ["Eurovia-Arbeiter-PSA-Assphaltmischwerk.webp", "Schönerlinde: Mitarbeiter des Asphalt-Mischwerks, für Eurovia Vinci (Hasselblad 501c)"],
    ],
    faq: [
      ["Kann Dirk in Laboren oder Reinräumen fotografieren?", "Das hängt von den Vorgaben des Betreibers ab. Zugang, Schutzkleidung und was im Bild erscheinen darf, klären Auftraggeber und Dirk vorab im Briefing."],
      ["Fotografiert Dirk auch Portraits für Gründer und Forschungsteams?", "Ja, Portraits für Geschäftsführung, Teams und Fachkräfte gehören zu seinen Aufträgen. Gearbeitet wird im Mittelformat bei dir vor Ort, im Büro, im Labor oder an einem Ort, den ihr gemeinsam wählt."],
    ],
    nachbarn: ["leipzig", "hannover"],
  },
  {
    slug: "hannover", ort: "Hannover", km: 290,
    title: "Businessfotograf Hannover – Dirk Mathesius",
    desc: "Businessfotograf für Hannover: Portrait, Industrie, Produkt und Reportage von Dirk Mathesius. Anreise ab Berlin im Angebot pauschal.",
    lead: "Weltleitmesse der Industrie, Versicherungen, Fahrzeugbau und Zulieferer: Hannover ist ein Standort, an dem Auftreten zum Geschäft gehört. Dirk Mathesius fotografiert für Unternehmen in Hannover, von Berlin aus.",
    branchen: [
      "Hannover ist Messestadt, Sitz großer Versicherer und Finanzdienstleister und Standort von Fahrzeugbau, Reifen- und Gummiindustrie und Zulieferern. Dazu kommen Maschinenbau, Landwirtschaftstechnik und ein breiter Mittelstand rund um die Messe. Das verlangt eine ruhige, verlässliche Bildsprache: Portraits mit Haltung, Produkte und Anlagen im Zusammenhang, Teams bei der Arbeit.",
      "Häufige Anlässe sind Standbilder und Teamportraits vor Messen, Führungskräfte-Portraits für Geschäftsberichte, Bilder für Recruiting und Reportagen von Kundenveranstaltungen und Betriebsjubiläen.",
    ],
    anlaesse: "Das Messegelände Hannover richtet unter anderem die Hannover Messe (Industrie), die Domotex (Bodenbeläge), die EuroTier (Tierhaltung) und die IAA Transportation (Nutzfahrzeuge) aus. Jede dieser Messen verlangt eigene Bilder: Produkte und Anlagen vorab, Team-Portraits am Stand und Reportage am Messetag.",
    fit: "Ein Einsatz in Hannover ist in Dirks Portfolio nicht belegt, und diese Seite behauptet keinen. Gezeigt werden Portraits und Reportagen, die zu den Hannoveraner Branchen passen, jeweils mit ihrem echten Aufnahmeort:",
    fitSchluss: "Diese Arbeiten entstanden unter anderem für nebenan.de, eine Amazon-Kampagne der Agentur Zucker PR und Eurovia Vinci. Sie zeigen, wie Dirk Menschen im Büro, im Event und auf der Baustelle fotografiert.",
    bilder: [
      ["Axumawit-Berhe_Managerin-nebenande.webp", "Berlin: Managerin von nebenan.de im Büro, Portrait für das Unternehmen"],
      ["Viviane-Geppert_Amazon-Weihnachtskampagne.webp", "Berlin: Moderatorin Viviane Geppert für eine Amazon-Weihnachtskampagne (Agentur Zucker PR)"],
      ["Eurovia-Brückenbau-Autobahn-Drohne.webp", "Wildbrücke über der laufenden Autobahn A7, aus der Drohne, für Eurovia Vinci"],
      ["Malick-Bauer-hate-aid-kampagne.webp", "Der Schauspieler Malick Bauer für eine Kampagne der NGO Hate Aid"],
    ],
    faq: [
      ["Kann Dirk zur Hannover Messe oder einer anderen Messe kommen?", "Eine Messe kann der Anlass für einen Auftrag sein, etwa Standbilder vorab, Team-Portraits oder Reportage am Messetag. Welche Akkreditierung der Veranstalter verlangt, klären wir vorab im Briefing."],
      ["Kann Dirk Führungskräfte in einem Versicherungs-Hochhaus fotografieren?", "Ja, Portraits für Geschäftsführung und Vorstand gehören zu seinen Aufträgen. Anmeldung, Zugang und Zeitfenster klären wir vorab im Briefing."],
    ],
    nachbarn: ["leipzig", "hamburg"],
  },
];

// Gemeinsame Bausteine (bewusst kurz — der größere Teil jeder Seite ist stadtspezifisch).
export const LEISTUNGEN = [
  ["Business-Portrait", "Portraits für Geschäftsführung, Teams und Fachkräfte, im Mittelformat bei dir vor Ort."],
  ["Industrie & Produkt", "Anlagen, Werke, Baustellen und Produkte, präzise und on location, auf Wunsch tethered."],
  ["Reportage & Imagekampagne", "Arbeitsalltag, Jubiläen, Konferenzen, Kampagnen für Magazine und Marken."],
  ["Sport & Event", "Sportmodels, Action und Veranstaltungen für Marken, Verbände und Veranstalter."],
];

export const ABLAUF = "Kurzes Briefing, Terminabstimmung, Shooting mit Profi-Ausrüstung und kuratierte Bildauswahl. Die Nutzungsrechte werden projektbezogen passend zum Einsatz vereinbart; Urheber bleibt © Dirk Mathesius.";

export const BERLIN_SEITEN = [
  { slug: "charakterportrait-berlin", label: "Charakterportrait Berlin" },
  { slug: "sportfotograf-berlin", label: "Sportfotograf Berlin" },
];

export const dateiName = (slug) => `businessfotograf-${slug}.html`;
export const ALLE_DATEIEN = [
  ...STAEDTE.map((s) => dateiName(s.slug)),
  ...BERLIN_SEITEN.map((b) => `${b.slug}.html`),
  "einsatzorte.html",
];

// ───────────────────────────────────────────────────────────────────────────────
// Seitenbau. Reine Funktion: bekommt SITE, E (Entity-Encoder) und bild(dateiname)
// → { src, alt }. Liefert je Seite { file, title, desc, headLd, body }; der Generator
// wickelt sie mit subPage() ein, der Test liest den body (kein Dateisystem nötig).
// ───────────────────────────────────────────────────────────────────────────────
export const STAEDTE_CSS = `
  .city{max-width:900px;}
  .city h1{font-size:clamp(24px,5vw,36px);line-height:1.15;margin:30px 0 14px;}
  .city .lead{font-size:clamp(15px,2.3vw,18px);line-height:1.65;color:#333;max-width:42em;margin:0 0 24px;}
  .city p{font-size:14px;line-height:1.7;color:#444;max-width:44em;margin:0 0 14px;}
  .city .anreise{border-left:3px solid #FF6600;padding:4px 0 4px 16px;margin:6px 0 10px;font-size:15px;color:#222;}
  .city .leistungen{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:0 0 6px;}
  .city .leistungen div{border:1px solid #eee;padding:14px 16px;border-radius:2px;}
  .city .leistungen b{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px;color:#222;}
  .city .leistungen span{font-size:12.5px;line-height:1.6;color:#666;}
  .city .galerie{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:10px 0 14px;}
  .city .galerie figure{margin:0;}
  .city .galerie img{width:100%;height:auto;display:block;background:#f2f2f2;}
  .city .galerie figcaption{font-size:11.5px;line-height:1.5;color:#777;margin-top:6px;}
  .city .orte{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 10px;font-size:13px;}
  .city .orte a{color:#222;text-decoration:none;border-bottom:1px solid #ccc;}
  .city .orte a:hover{color:#FF6600;border-color:#FF6600;}
  .city .faq details{border-bottom:1px solid #eee;padding:12px 0;}
  .city .faq summary{cursor:pointer;font-size:13.5px;color:#333;list-style:none;}
  .city .faq summary::-webkit-details-marker{display:none;}
  .city .faq summary:before{content:"+ ";color:#FF6600;}
  .city .faq p{margin:10px 0 0;font-size:12.5px;color:#666;}
  html.dark .city .lead{color:#cfcfcf;}
  html.dark .city p{color:#bdbdbd;}
  html.dark .city .anreise{color:#eee;}
  html.dark .city .leistungen div{border-color:#3a3632;}
  html.dark .city .leistungen b{color:#eee;}
  html.dark .city .leistungen span,html.dark .city .galerie figcaption,html.dark .city .faq p{color:#9e9e9e;}
  html.dark .city .orte a{color:#ddd;border-color:#555;}
  html.dark .city .faq summary{color:#ddd;}
`;

export function baueSeiten({ SITE, E, bild }) {
  const seiten = [];
  const galerie = (liste) => `<section class="galerie" data-lightbox>${liste.map(([datei, unterschrift]) => {
    const b = bild(datei);
    return `<figure><img src="${E(b.src.split("/").map(encodeURIComponent).join("/"))}" alt="${E(b.alt)}" loading="lazy" decoding="async" /><figcaption>${E(unterschrift)}</figcaption></figure>`;
  }).join("")}</section>`;
  const faqHtml = (faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${E(q)}</summary><p>${E(a)}</p></details>`).join("")}</div>`;
  const faqLd = (faq) => ({ "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  const crumbs = (name, url) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Start", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Einsatzorte", item: `${SITE}/einsatzorte.html` },
    { "@type": "ListItem", position: 3, name, item: url } ] });
  const anbieter = { "@type": "Person", name: "Dirk Mathesius", url: `${SITE}/`, address: { "@type": "PostalAddress", addressLocality: "Berlin", addressCountry: "DE" } };
  const cta = (text) => `<div class="cta"><p>${E(text)}</p><a class="book" href="/info.html#kontakt">Angebot anfragen →</a></div>`;
  const leistungenHtml = `<div class="leistungen">${LEISTUNGEN.map(([t, d]) => `<div><b>${E(t)}</b><span>${E(d)}</span></div>`).join("")}</div>`;
  const orteLinks = (ausser) => `<p class="orte">${STAEDTE.filter((s) => s.slug !== ausser)
    .map((s) => `<a href="/${dateiName(s.slug)}">Businessfotograf ${E(s.ort)}</a>`).join("")}</p>`;

  // ── Stadtseiten ─────────────────────────────────────────────
  for (const s of STAEDTE) {
    const file = dateiName(s.slug), url = `${SITE}/${file}`;
    const faq = [
      [`Fotografiert Dirk Mathesius auch in ${s.ort}?`, ANREISE(s.ort)],
      [`Hat Dirk ein Studio in ${s.ort}?`, `Nein, Dirk sitzt in Berlin. In ${s.ort} fotografiert er bei dir vor Ort, im Büro, im Werk, auf der Baustelle oder am Veranstaltungsort, oder an einem Ort, den ihr gemeinsam festlegt.`],
      ...s.faq,
      [`Wie weit ist ${s.ort} von Berlin entfernt?`, `Rund ${s.km} Straßenkilometer (Routenberechnung ab Berlin-Mitte). Wie die Anreise im Angebot berechnet wird, steht oben: individuell und pauschal.`],
      ["Was kostet ein Shooting?", "Das hängt von Aufwand, Umfang und Nutzungsrechten ab. Du bekommst ein Angebot auf Anfrage, die Anreise ist darin als Pauschale enthalten."],
    ];
    const nachbarn = s.nachbarn.map((n) => STAEDTE.find((x) => x.slug === n)).filter(Boolean);
    const body = `
  <div class="city">
    <h1>Businessfotograf ${E(s.ort)} — Portrait, Industrie, Produkt und Reportage</h1>
    <p class="lead">${E(s.lead)}</p>

    <h2>Was Dirk Mathesius für Unternehmen fotografiert</h2>
    <p>Seit 1997 fotografiert Dirk Mathesius für Magazine und Marken wie Stern, Men’s Health, Red Bull, adidas und BMW Motorrad. Für Unternehmen in ${E(s.ort)} sind das vier Leistungen:</p>
    ${leistungenHtml}

    <h2>Branchen in ${E(s.ort)}</h2>
    ${s.branchen.map((p) => `<p>${E(p)}</p>`).join("\n    ")}

    <h2>Messen und Anlässe</h2>
    <p>${E(s.anlaesse)}</p>

    <h2>Arbeiten, die zu ${E(s.ort)} passen</h2>
    <p>${E(s.fit)}</p>
    ${galerie(s.bilder)}
    <p>${E(s.fitSchluss)}</p>

    <h2>Anreise und Ablauf</h2>
    <p class="anreise">${E(ANREISE(s.ort))}</p>
    <p>${E(`Von Berlin nach ${s.ort} sind es rund ${s.km} Straßenkilometer. ${ABLAUF}`)}</p>

    <h2>Fragen zu ${E(s.ort)}</h2>
    ${faqHtml(faq)}

    ${cta(`Ein Projekt in ${s.ort}? Kurz Anlass, Termin und Ort nennen, das Angebot kommt meist innerhalb von 24 Stunden.`)}

    <h2>Weitere Einsatzorte</h2>
    <p class="orte">${nachbarn.map((n) => `<a href="/${dateiName(n.slug)}">Businessfotograf ${E(n.ort)}</a>`).join("")}<a href="/einsatzorte.html">Alle Einsatzorte</a><a href="/hochzeitsfotograf-berlin.html">Fotograf Berlin: Business &amp; Hochzeit</a></p>
  </div>`;
    seiten.push({ file, title: s.title, desc: s.desc,
      headLd: [
        { "@context": "https://schema.org", "@type": "Service", serviceType: "Business- und Unternehmensfotografie",
          name: `Businessfotograf für ${s.ort} — Dirk Mathesius`, provider: anbieter, areaServed: { "@type": "City", name: s.ort }, url },
        faqLd(faq), crumbs(`Businessfotograf ${s.ort}`, url) ],
      body });
  }

  // ── Berlin: Charakterportrait ───────────────────────────────
  {
    const file = "charakterportrait-berlin.html", url = `${SITE}/${file}`;
    const faq = [
      ["Was ist ein Charakterportrait?", "Ein Portrait, das eine Person in ihrer Haltung zeigt, statt sie zu posieren: Blick, Körpersprache und Umgebung erzählen etwas über sie. Es unterscheidet sich vom Passbild und vom Standard-Businessfoto."],
      ["Für wen ist ein Charakterportrait gedacht?", "Für Menschen, die sichtbar sein wollen: Geschäftsführung, Autorinnen, Künstler, Sportlerinnen, Gründer. Auch Magazine, Verlage und Marken beauftragen sie, etwa für Titelgeschichten, Interviews oder Kampagnen."],
      ["Wo wird fotografiert?", "In Berlin bei dir vor Ort, zum Beispiel im Büro, in der Wohnung, im Atelier oder an einem Ort mit Bedeutung für dich. Dirk arbeitet im Mittelformat (Hasselblad 501c), digital und auf Film."],
      ["Wie läuft ein Shooting ab?", ABLAUF],
      ["Was kostet ein Charakterportrait?", "Das hängt von Aufwand, Umfang und Nutzungsrechten ab. Du bekommst ein Angebot auf Anfrage."],
      ["Fotografiert Dirk auch Business-Portraits und Bewerbungsfotos?", "Ja, kurze Sessions für LinkedIn, Website oder Bewerbung gehören dazu. Mehr dazu auf der Seite „Hochzeit & Business Fotograf Berlin“."],
    ];
    const body = `
  <div class="city">
    <h1>Charakterportrait Berlin — Portraits mit Haltung</h1>
    <p class="lead">Ein Charakterportrait zeigt nicht, wie jemand aussieht, sondern wie jemand ist. Dirk Mathesius fotografiert sie in Berlin, seit 1997, für Magazine, Marken und Menschen, die gesehen werden wollen.</p>

    <h2>Was ein Charakterportrait ausmacht</h2>
    <p>Ein Charakterportrait lebt von Ruhe und Nähe. Der Ort gehört zur Person, das Licht folgt dem Menschen, und niemand wird in eine Pose geschoben. Dirk Mathesius arbeitet dafür im Mittelformat mit der Hasselblad 501c, mit digitalem Rückteil und auf Farb- und Schwarzweißfilm.</p>
    <p>Seine Portraits erschienen in Magazinen wie Stern, Men’s Health und Runners World und entstanden für Auftraggeber wie audible, nebenan.de und BMW Motorrad. Die Arbeiten unten zeigen, wie unterschiedlich das aussehen kann.</p>

    <h2>Portraits aus Dirks Portfolio</h2>
    ${galerie([
      ["Axumawit-Berhe_Managerin-nebenande.webp", "Berlin: Axumawit Berhe, Managerin bei nebenan.de"],
      ["Michael-Michalsky_Bar-Reingold.webp", "Berlin, Bar Reingold: der Designer Michael Michalsky"],
      ["Jannik-Schuemann_audible.webp", "Berlin: der Schauspieler Jannik Schuemann für audible"],
      ["Joyce-Huebner_runners-world_Drachenberg.webp", "Berlin, Drachenberg: Joyce Hübner für Runners World"],
      ["Axel-Prahl_Küche_Mens-Health.webp", "Der Schauspieler Axel Prahl in der Küche, für Men’s Health"],
      ["schwarz-weiss_Frauen-Portrait.webp", "Freie Arbeit: Schwarzweiß-Portrait auf Negativfilm (Hasselblad 501c)"],
    ])}
    <p>Alle Portraits der Rubrik findest du in der Galerie <a href="/folks.html">People</a>.</p>

    <h2>Berlin als Kulisse</h2>
    <p>Berlin liefert Orte mit Charakter: Fabriketagen und Hinterhöfe, Bars, Kanalufer, Dachterrassen und Hügel wie den Drachenberg und den Teufelsberg. Der Ort wird gemeinsam so gewählt, dass er zur Person passt, nicht umgekehrt. Er arbeitet in Berlin und im Umland; für andere Städte gilt die Regelung unten.</p>

    <h2>Ablauf und Anreise</h2>
    <p>${E(ABLAUF)}</p>
    <p class="anreise">Dirk sitzt in Berlin, die Anreise innerhalb Berlins ist nicht Thema. Für Aufträge außerhalb gilt: Die Anreise wird im Angebot individuell und pauschal berechnet.</p>

    <h2>Fragen zum Charakterportrait</h2>
    ${faqHtml(faq)}

    ${cta("Ein Portrait mit Haltung? Kurz Anlass und Wunschtermin nennen, das Angebot kommt meist innerhalb von 24 Stunden.")}

    <h2>Mehr aus Berlin</h2>
    <p class="orte"><a href="/sportfotograf-berlin.html">Sportfotograf Berlin</a><a href="/folks.html">Galerie People</a><a href="/hochzeitsfotograf-berlin.html">Hochzeit &amp; Business Fotograf Berlin</a><a href="/einsatzorte.html">Alle Einsatzorte</a></p>
  </div>`;
    seiten.push({ file, title: "Charakterportrait Berlin – Dirk Mathesius", desc: "Charakterportrait in Berlin: Portraits mit Haltung für Magazine, Marken und Menschen, fotografiert von Dirk Mathesius im Mittelformat. Angebot auf Anfrage.",
      headLd: [ { "@context": "https://schema.org", "@type": "Service", serviceType: "Charakterportrait, Portraitfotografie", name: "Charakterportrait Berlin — Dirk Mathesius", provider: anbieter, areaServed: { "@type": "City", name: "Berlin" }, url }, faqLd(faq), crumbs("Charakterportrait Berlin", url) ], body });
  }

  // ── Berlin: Sportfotograf ───────────────────────────────────
  {
    const file = "sportfotograf-berlin.html", url = `${SITE}/${file}`;
    const faq = [
      ["Für wen fotografiert Dirk Sport?", "Für Marken, Magazine, Verbände, Vereine und Veranstalter: Kampagnen, Editorial, Portraits von Athletinnen und Athleten, Bilder für Pressearbeit und Website."],
      ["Welche Sportarten hat Dirk fotografiert?", "Laufen, Fußball, Volleyball, BMX und Mountainbike, Inline-Skating, Freerunning, Breakdance und Akrobatik, teils mit professionellen Sportmodels und Stunts."],
      ["Wo wird fotografiert?", "In Berlin und im Umland am Ort des Geschehens: im Stadion, auf der Strecke, in der Halle oder an einem Ort mit Bildwirkung, wie dem Olympiastadion, dem Teufelsberg oder an der Berliner Mauer."],
      ["Wie läuft ein Auftrag ab?", ABLAUF],
      ["Was kostet ein Sportshooting?", "Das hängt von Aufwand, Umfang und Nutzungsrechten ab. Du bekommst ein Angebot auf Anfrage."],
      ["Gibt es Action- und Sportshootings mit Models?", "Ja, dynamische Action- und Sportshootings mit professionellen Sportmodels: echte Bewegung, ohne Bildbearbeitung."],
    ];
    const body = `
  <div class="city">
    <h1>Sportfotograf Berlin — für Marken, Magazine und Verbände</h1>
    <p class="lead">Sport zeigt sich in einem Moment: Absprung, Atem, Blickkontakt. Dirk Mathesius fotografiert ihn in Berlin, seit 1997, für Runners World, Red Bull, adidas und Vereine der Stadt.</p>

    <h2>Sportfotografie, die für einen Auftraggeber arbeitet</h2>
    <p>Dirk fotografiert Sport als Auftrag: Kampagnen für Marken, Editorial für Magazine, Portraits von Athletinnen und Athleten und Bilder für Verbände und Veranstalter. Portraits entstehen im Mittelformat (Hasselblad 501c), Action in schneller Folge, immer mit echter Bewegung statt gestellter Pose.</p>
    ${leistungenHtml}

    <h2>Sport in Berlin</h2>
    <p>Berlin bietet Orte, die jedes Sportbild tragen: das Olympiastadion und das Olympische Dorf, den Teufelsberg und den Drachenberg, die Reste der Berliner Mauer, Hallen, Brücken und das Spreeufer.</p>
    <p>Berlin ist zudem Standort großer Laufveranstaltungen, vom Halbmarathon bis zum Marathon, und vieler Vereine mit eigener Öffentlichkeitsarbeit. Dirks Bilder entstanden im Umfeld des SCC Berlin, beim Generali Halbmarathon und für Runners World.</p>

    <h2>Arbeiten aus Berlin</h2>
    ${galerie([
      ["Juergen-Lock-CEO-SCC-Berlin.webp", "Berlin, Olympiastadion: Jürgen Lock, Geschäftsführer des SCC, für Runners World"],
      ["Generali-Halbmarathon-Reichstag-SCC.webp", "Berlin, Reichstag: Warm-up beim Generali Halbmarathon, SCC Berlin"],
      ["Michael-Ebel-Men's-Health-Magazin.webp", "Berlin, Olympisches Dorf: Michael Ebel für Runners World"],
      ["Franziska-Koch-Schiedsrichterin-Runners-World-Magazin.webp", "Die Schiedsrichterin Franziska Koch im Umkleideraum, für Runners World"],
      ["Stefan-Horngacher-inline-skater-Treppe-Red-Bull.webp", "Stefan Horngacher, Inline-Skating, für Red Bull"],
      ["John-Foerster-freerunner-Sprung-adidas.webp", "Freerunning-Sprung für den adidas Global Lookbook Men’s Training"],
    ])}
    <p>Die ganze Rubrik zeigt die Galerie <a href="/sport.html">Sport</a>.</p>

    <h2>Ablauf und Anreise</h2>
    <p>${E(ABLAUF)}</p>
    <p class="anreise">Dirk sitzt in Berlin, die Anreise innerhalb Berlins ist nicht Thema. Für Aufträge außerhalb gilt: Die Anreise wird im Angebot individuell und pauschal berechnet.</p>

    <h2>Fragen zur Sportfotografie</h2>
    ${faqHtml(faq)}

    ${cta("Ein Sportprojekt in Berlin? Kurz Anlass, Termin und Ort nennen, das Angebot kommt meist innerhalb von 24 Stunden.")}

    <h2>Mehr aus Berlin</h2>
    <p class="orte"><a href="/charakterportrait-berlin.html">Charakterportrait Berlin</a><a href="/sport.html">Galerie Sport</a><a href="/einsatzorte.html">Alle Einsatzorte</a></p>
  </div>`;
    seiten.push({ file, title: "Sportfotograf Berlin – Dirk Mathesius", desc: "Sportfotograf in Berlin für Marken, Magazine und Verbände: Kampagnen, Editorial und Athleten-Portraits von Dirk Mathesius. Angebot auf Anfrage.",
      headLd: [ { "@context": "https://schema.org", "@type": "Service", serviceType: "Sportfotografie", name: "Sportfotograf Berlin — Dirk Mathesius", provider: anbieter, areaServed: { "@type": "City", name: "Berlin" }, url }, faqLd(faq), crumbs("Sportfotograf Berlin", url) ], body });
  }

  // ── Übersicht ───────────────────────────────────────────────
  {
    const file = "einsatzorte.html", url = `${SITE}/${file}`;
    const body = `
  <div class="city">
    <h1>Einsatzorte — Fotograf Dirk Mathesius</h1>
    <p class="lead">Dirk Mathesius arbeitet von Berlin aus. Für Aufträge in anderen Städten reist er an; die Anreise wird im Angebot individuell und pauschal berechnet.</p>

    <h2>Berlin</h2>
    <p class="orte"><a href="/charakterportrait-berlin.html">Charakterportrait Berlin</a><a href="/sportfotograf-berlin.html">Sportfotograf Berlin</a><a href="/hochzeitsfotograf-berlin.html">Hochzeit &amp; Business Fotograf Berlin</a></p>

    <h2>Unternehmensfotografie in weiteren Städten</h2>
    <p>Business-Portrait, Industrie und Produkt, Reportage und Imagekampagne, jeweils mit den Branchen, Messen und Anlässen der Stadt:</p>
    <p class="orte">${STAEDTE.map((s) => `<a href="/${dateiName(s.slug)}">Businessfotograf ${E(s.ort)}</a>`).join("")}</p>

    <h2>Andere Orte</h2>
    <p>Deutschlandweit und international auf Anfrage. Nenne einfach Stadt, Anlass und Termin.</p>

    ${cta("Ein Projekt an einem anderen Ort? Kurz Anlass, Termin und Ort nennen.")}
  </div>`;
    seiten.push({ file, title: "Einsatzorte – Fotograf Dirk Mathesius", desc: "Dirk Mathesius fotografiert von Berlin aus und reist an: Hamburg, München, Frankfurt, Köln, Düsseldorf. Anreise im Angebot pauschal.",
      headLd: [ { "@context": "https://schema.org", "@type": "CollectionPage", name: "Einsatzorte — Fotograf Dirk Mathesius", url, about: anbieter }, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Start", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Einsatzorte", item: url } ] } ], body });
  }
  return seiten;
}
