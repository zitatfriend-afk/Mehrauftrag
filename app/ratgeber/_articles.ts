// Ratgeber-Inhalte für mehrauftrag.de.
// Reines Datenmodul (kein "use client"), wird von der Hub-Seite (/ratgeber)
// und der dynamischen Artikel-Route (/ratgeber/[slug]) serverseitig gelesen.
// Jeder Artikel liefert seine eigenen Metadaten + JSON-LD (Article + FAQPage).

export type FAQ = { q: string; a: string };
export type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  // Optionaler Kontextlink am Ende des Abschnitts. Absaetze werden als
  // reiner Text gerendert, deshalb braucht ein Link im Fliesstext ein
  // eigenes Feld statt HTML im String.
  link?: RelatedLink;
  // Zweiter und weiterer Kontextlink im selben Abschnitt. Gebraucht, seit ein
  // Abschnitt sowohl seinen alten Verweis behalten als auch auf einen neuen
  // Ratgeber zeigen soll, ohne dass dafuer ein eigener Abschnitt entsteht.
  links?: RelatedLink[];
  // Kurzer Hinweis mit Knopf am Ende des Abschnitts. Gedacht fuer die Stelle,
  // an der dem Leser gerade klar wird, was ihm fehlt. Ein Kasten am Anfang
  // erreicht ihn dort nicht mehr.
  hinweis?: { text: string; cta: RelatedLink };
  // Quellen mit externem Link, werden klein unter dem Abschnitt ausgegeben und
  // oeffnen in einem neuen Tab. Seit 11.11.2026, damit Zahlen in den Artikeln
  // direkt belegt sind.
  quellen?: RelatedLink[];
  // Einfache Vergleichstabelle. Erste Spalte ist die Zeilenueberschrift. Auf
  // dem Handy ist die Tabelle waagerecht scrollbar.
  tabelle?: { kopf: string[]; zeilen: string[][]; hinweis?: string };
};
export type RelatedLink = { label: string; href: string };

export type Category = "Branchen" | "Grundlagen" | "Regional" | "Telefon";

export type Article = {
  slug: string;
  category: Category;
  title: string; // H1 auf der Seite
  metaTitle: string; // <title>
  description: string; // Meta-Description
  datePublished: string; // ISO
  dateModified: string; // ISO
  readingTime: string; // z.B. "6 Min."
  intro: string[]; // Einleitung (Lead)
  sections: Section[];
  faqs: FAQ[];
  related: RelatedLink[];
  // Optionaler Angebotsblock direkt nach der Einleitung. Gebraucht fuer
  // Artikel, die Klicks von genau der Zielgruppe bekommen, die Mehr Auftrag
  // als Kunden sucht (z. B. Schweissbetriebe). Ohne diesen Block sah ein
  // Leser das passende Angebot erst ganz am Ende des Artikels.
  angebot?: Angebot;
  // Eigener Abschlusskasten statt "Kostenlose Analyse anfordern". Gebraucht fuer
  // Artikel zum Auftrags-Filter, deren Leser kein Website-Thema haben.
  abschluss?: { titel: string; text: string; cta: RelatedLink };
  // Blendet die Anmeldebox fuer den Website-Check aus (passt nicht zu jedem Thema).
  ohneWebsiteCheck?: boolean;
};

export type Angebot = {
  titel: string;
  text: string;
  punkte?: string[];
  // Kleinerer erster Schritt (kostenlose Pruefung). Ist er gesetzt, wird er der
  // Hauptknopf und cta rutscht als Textlink dahinter. Hintergrund 07.11.2026:
  // Leser der Schweisser-Ratgeber suchen Auftraege, eine neue Website ist fuer
  // sie ein grosser Schritt. Die Pruefung holt sie dort ab, wo sie stehen.
  pruefung?: RelatedLink;
  // Telefon und WhatsApp direkt im Kasten anzeigen.
  telefon?: boolean;
  cta: RelatedLink;
  referenz?: RelatedLink;
};

export const CATEGORY_LABEL: Record<Category, string> = {
  Branchen: "Branchen-Ratgeber",
  Grundlagen: "Grundlagen & Vergleiche",
  Regional: "Regional",
  Telefon: "Anfragen und Telefon",
};

export const ARTICLES: Article[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // BRANCHEN
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "online-marketing-restaurant",
    category: "Branchen",
    title: "Das Google-Unternehmensprofil für Restaurants richtig pflegen",
    metaTitle: "Google-Profil für Restaurants richtig pflegen | Ratgeber",
    description:
      "Was Gäste im Google-Profil sehen, bevor sie sich entscheiden: Öffnungszeiten, Fotos, Speisekarte und Bewertungen. Für Restaurants, Pizzerien und Cafés.",
    datePublished: "2026-08-02",
    dateModified: "2026-08-25",
    readingTime: "7 Min.",
    intro: [
      "Die meisten Gäste entscheiden heute am Handy, wo sie essen gehen. Die Gäste tippen etwas wie Pizzeria in der Nähe oder Restaurant Offenbach in Google ein und schauen sich in wenigen Sekunden an, was ihnen angezeigt wird: die Karte, die Bewertungen, die Fotos, die Öffnungszeiten. Wer hier nicht sauber auftaucht, verliert Gäste an das Lokal von nebenan, oft ohne es überhaupt zu merken.",
      "Die gute Nachricht: Für ein Restaurant ist gutes Online-Marketing kein Hexenwerk. Es kommt auf wenige Bausteine an, die zusammenspielen. Dieser Leitfaden zeigt sie der Reihe nach.",
    ],
    sections: [
      {
        heading: "Das Google-Unternehmensprofil ist wichtiger als die Website",
        paragraphs: [
          "Für die Gastronomie ist der Eintrag bei Google (das Google-Unternehmensprofil) meist der erste Kontaktpunkt mit einem neuen Gast. Er entscheidet, ob jemand anruft, den Weg heraussucht oder einfach weiterscrollt. Deshalb sollte er vollständig und aktuell sein: korrekte Öffnungszeiten inklusive Feiertagen, Telefonnummer, Adresse, Speisekarte und viele appetitliche Fotos vom Essen und vom Lokal.",
          "Ein gepflegtes Profil mit vielen guten Bewertungen taucht bei der lokalen Suche weiter oben auf und bringt spürbar mehr Anrufe und Laufkundschaft. Das ist der Hebel mit dem besten Verhältnis von Aufwand zu Wirkung.",
        ],
        bullets: [
          "Öffnungszeiten und Feiertage immer aktuell halten",
          "Regelmäßig frische Fotos hochladen, besonders vom Essen",
          "Die Speisekarte direkt im Profil hinterlegen",
          "Auf jede Bewertung freundlich antworten, auch auf kritische",
        ],
      },
      {
        heading: "Die eigene Website: der Ort, an dem der Gast bucht",
        paragraphs: [
          "Das Google-Profil bringt den Gast zu Ihnen, die Website macht aus dem Interesse eine Buchung. Sie muss auf dem Handy blitzschnell laden und das Wichtigste sofort zeigen: Speisekarte, Öffnungszeiten, Anfahrt und eine einfache Möglichkeit, einen Tisch zu reservieren oder anzurufen. Alles, was einen hungrigen Menschen zum Suchen zwingt, kostet Reservierungen.",
          "Gerade Lieferdienste, Foodtrucks und kleinere Lokale unterschätzen oft, wie viel eine klare, schnelle Seite ausmacht. Sie ist außerdem die Basis dafür, dass Google und KI-Systeme wie ChatGPT Ihren Betrieb korrekt verstehen und weiterempfehlen können.",
        ],
      },
      {
        heading: "Bewertungen sind die neue Mundpropaganda",
        paragraphs: [
          "Kaum jemand geht heute essen, ohne vorher kurz auf die Sterne zu schauen. Bewertungen wirken doppelt, denn sie überzeugen unentschlossene Gäste und verbessern Ihre Position bei Google. Wichtig ist nicht nur die Menge, sondern auch, dass regelmäßig neue dazukommen und dass Sie darauf reagieren.",
          "Der einfachste Weg zu mehr Bewertungen ist, aktiv danach zu fragen: ein kleiner Hinweis auf dem Kassenbon, ein QR-Code am Tisch oder eine kurze Nachricht nach der Reservierung mit einem direkten Bewertungslink. Zufriedene Gäste bewerten gern, wenn man es ihnen leicht macht.",
        ],
      },
      {
        heading: "Wann sich Werbung lohnt",
        paragraphs: [
          "Wenn die Grundlagen stehen, kann bezahlte Werbung den Umschwung beschleunigen, etwa Google Ads für Suchbegriffe mit klarer Absicht oder Anzeigen auf Instagram und Facebook für ein neues Menü oder einen Brunch. Sinnvoll ist das aber erst, wenn Profil und Website überzeugen, denn Werbung verstärkt nur, was schon da ist. Auf ein schwaches Fundament Geld zu werfen, bringt selten etwas.",
        ],
        link: { label: "Website für Restaurants mit Online-Reservierung", href: "/webseite-fuer-restaurant" },
      },
    ],
    faqs: [
      {
        q: "Was ist wichtiger für ein Restaurant, die Website oder Google?",
        a: "Beides zusammen. Das Google-Unternehmensprofil ist meist der erste Kontakt und entscheidet über die Sichtbarkeit in der Nähe-Suche. Die Website ist der Ort, an dem der Gast dann reserviert oder anruft. Am stärksten wirkt es, wenn beides gepflegt ist und aufeinander abgestimmt.",
      },
      {
        q: "Wie bekomme ich mehr Google-Bewertungen für mein Lokal?",
        a: "Fragen Sie aktiv danach und machen Sie es den Gästen leicht: ein QR-Code am Tisch oder auf dem Kassenbon, der direkt zum Bewertungsformular führt, wirkt am besten. Antworten Sie außerdem auf jede Bewertung, das erhöht die Wahrscheinlichkeit weiterer Bewertungen.",
      },
      {
        q: "Lohnt sich eine eigene Website, wenn ich schon bei Lieferdiensten gelistet bin?",
        a: "Ja. Auf Lieferplattformen zahlen Sie hohe Provisionen und der Gast gehört der Plattform, nicht Ihnen. Eine eigene, schnelle Website mit Reservierung und Direktbestellung macht Sie unabhängiger und ist die Basis dafür, dass Google und KI-Systeme Sie korrekt anzeigen.",
      },
    ],
    related: [
      { label: "Website für Restaurants", href: "/webseite-fuer-restaurant" },
      { label: "Website für Pizzerien", href: "/webseite-fuer-pizzeria" },
      { label: "Website für Cafés", href: "/webseite-fuer-cafe" },
      { label: "Website für Bars und Lounges", href: "/webseite-fuer-bar" },
      { label: "Website für Foodtrucks und Catering", href: "/webseite-fuer-foodtruck" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "kunden-gewinnen-handwerk",
    category: "Branchen",
    title: "Kundengewinnung im Handwerk: wie Handwerksbetriebe neue Kunden gewinnen",
    metaTitle: "Kundengewinnung im Handwerk: so gewinnen Sie neue Kunden",
    description:
      "Kundengewinnung und Kundenakquise im Handwerk: welche Wege neue Kunden bringen, ob sich gekaufte Leads lohnen und wie keine Anfrage verloren geht.",
    datePublished: "2026-08-02",
    dateModified: "2026-11-24",
    readingTime: "11 Min.",
    intro: [
      "Viele Handwerksbetriebe leben seit Jahren von Empfehlungen und haben nie Werbung gebraucht. Trotzdem verändert sich der Markt: Auch wer eine Empfehlung bekommt, googelt heute erst einmal den Namen, bevor er anruft. Findet er dann nichts oder nur einen veralteten Auftritt, entsteht Zweifel, und der Anruf bleibt aus.",
      "Gleichzeitig suchen immer mehr Menschen direkt online nach einem Betrieb in ihrer Nähe. Dieser Leitfaden zeigt die Wege der Kundengewinnung im Handwerk im Überblick, von der Empfehlung über Google bis zur aktiven Kundenakquise bei Hausverwaltungen und Bauunternehmen, und wie ein Betrieb die Anfragen zuverlässig abholt, ohne dabei die Stammkundschaft aus dem Blick zu verlieren.",
    ],
    sections: [
      {
        heading: "Kundengewinnung im Handwerk: die Wege im Überblick",
        paragraphs: [
          "Neue Kunden kommen im Handwerk über wenige, immer gleiche Wege. Entscheidend ist nicht, möglichst viele davon gleichzeitig zu bespielen, sondern die zwei oder drei zu pflegen, die zu Ihrem Betrieb und zu Ihren Wunschaufträgen passen.",
          "Ein Betrieb, der Bäder für Privatkunden saniert, gewinnt seine Kunden anders als einer, der für Generalunternehmer im Trockenbau arbeitet. Deshalb lohnt es sich, vorher klar zu sagen, wer der ideale Auftraggeber ist und wo dieser Mensch sucht, wenn er einen Betrieb braucht.",
        ],
        bullets: [
          "Empfehlungen und Stammkunden, gezielt angestoßen statt dem Zufall überlassen",
          "Das Google-Unternehmensprofil für Suchen in der Nähe",
          "Eine Website mit einer eigenen Seite für jede wichtige Leistung",
          "Bewertungen, die nach jedem Auftrag eingesammelt werden",
          "Gewerbliche Auftraggeber wie Hausverwaltungen, Bauträger und Generalunternehmer",
          "Vermittlungsportale und bezahlte Werbung als Ergänzung, nicht als Fundament",
        ],
      },
      {
        heading: "Kundenakquise im Handwerk: aktiv werden statt abwarten",
        paragraphs: [
          "Kundenakquise heißt, nicht nur auf Anfragen zu warten, sondern selbst auf mögliche Auftraggeber zuzugehen. Bei Privatkunden ist das selten sinnvoll, bei gewerblichen Auftraggebern dagegen oft der direkteste Weg zu planbaren Aufträgen.",
          "Hausverwaltungen, Wohnungsbaugesellschaften, Bauträger und Generalunternehmer brauchen laufend verlässliche Betriebe. Ein kurzer Anruf beim richtigen Ansprechpartner, eine Vorstellung per E-Mail mit Leistungen, Einsatzgebiet und Referenzen und ein freundliches Nachfassen nach einigen Wochen bringen hier mehr als jede Anzeige. Wichtig ist, dass der Angesprochene danach auf Ihrer Website findet, was er prüft: Gewerke, Einsatzgebiet, Erreichbarkeit und Beispiele echter Arbeit.",
          "Auch auf der Baustelle selbst passiert Akquise. Ein sauberes Bauschild, ein beschriftetes Fahrzeug und ein ordentlicher Auftritt sorgen dafür, dass Nachbarn fragen, wer da arbeitet. Wer Ihren Namen dann googelt, sollte sofort fündig werden.",
        ],
      },
      {
        heading: "Leads für Handwerker kaufen oder selbst generieren?",
        paragraphs: [
          "Vermittlungsportale versprechen Anfragen auf Knopfdruck. Bezahlt wird je nach Portal pro Kontakt, pro Auftrag oder über ein Abo, und dieselbe Anfrage geht oft an mehrere Betriebe gleichzeitig. Den Auftrag bekommt dann häufig, wer am schnellsten anruft oder am günstigsten anbietet.",
          "Zum Einstieg oder um ruhige Wochen aufzufüllen, kann das sinnvoll sein. Als einzige Quelle macht es abhängig, weil die Kosten mit jeder Anfrage weiterlaufen und nichts bleibt, sobald Sie aufhören zu zahlen.",
          "Selbst generierte Anfragen über die eigene Website und das Google-Profil kommen dagegen nur zu Ihnen. Sie brauchen länger, bis sie fließen. Dafür kostet die einzelne Anfrage später nichts extra, und der Anrufer hat sich schon für Ihren Betrieb entschieden, bevor er wählt.",
        ],
        link: { label: "Website für Handwerker erstellen lassen: Aufbau, Ablauf und Preis", href: "/website-fuer-handwerker" },
      },
      {
        heading: "Wunschkunden statt Preisjäger",
        paragraphs: [
          "Mehr Anfragen sind nicht automatisch besser. Wer jede Anfrage annimmt, verbringt viel Zeit mit Besichtigungen und Angeboten für Aufträge, die nie zustande kommen oder sich nicht rechnen.",
          "Wunschkunden gewinnen Sie, indem Sie klar sagen, was Sie machen und was nicht. Eine Website, die Ihre Spezialgebiete, Ihr Einsatzgebiet und typische Projekte zeigt, zieht genau die Menschen an, die so etwas suchen, und hält die fern, die nur den niedrigsten Preis wollen. Zeigen Sie Qualität mit echten Fotos und Beispielen statt mit Rabatten.",
        ],
      },
      {
        heading: "Den Handwerksbetrieb bekannter machen",
        paragraphs: [
          "Bekanntheit entsteht im Handwerk vor allem vor Ort und über Wiederholung. Wer in seiner Gegend immer wieder auftaucht, auf Fahrzeugen, auf Bauschildern, im Google-Profil und mit guten Bewertungen, wird zu dem Betrieb, an den man zuerst denkt.",
          "Online heißt das: ein vollständiges Google-Unternehmensprofil mit aktuellen Fotos, regelmäßig neue Bewertungen und Einträge in den wichtigsten Branchenverzeichnissen, überall mit demselben Namen, derselben Adresse und derselben Telefonnummer.",
        ],
      },
      {
        heading: "Kundenbindung: Stammkunden bringen die nächsten Aufträge",
        paragraphs: [
          "Ein zufriedener Kunde ruft wieder an und empfiehlt Sie weiter, aber nur, wenn er Sie nicht vergisst. Kundenbindung im Handwerk ist deshalb vor allem Erreichbarkeit und Erinnerung.",
          "Bieten Sie bei passenden Gewerken Wartung oder regelmäßige Prüfungen an, melden Sie sich nach einem größeren Auftrag einige Wochen später kurz, ob alles passt, und bitten Sie bei dieser Gelegenheit um eine Bewertung oder eine Empfehlung. Wer so arbeitet, braucht weniger neue Kunden, weil die bestehenden bleiben.",
        ],
      },
      {
        heading: "In der Nähe gefunden werden: lokale Sichtbarkeit",
        paragraphs: [
          "Wenn jemand Elektriker Rodgau oder Gebäudereinigung Frankfurt sucht, entscheidet die lokale Suche bei Google darüber, wer den Auftrag bekommt. Zwei Dinge zahlen darauf ein: ein vollständiges Google-Unternehmensprofil und eine Website, die eindeutig sagt, was Sie machen und wo Sie tätig sind.",
          "Tragen Sie überall dieselben Kontaktdaten ein, exakt gleich geschrieben: Name, Adresse und Telefonnummer. Diese Konsistenz über Website, Google und Branchenverzeichnisse hinweg ist einer der wichtigsten Faktoren für gute lokale Platzierungen.",
        ],
        link: { label: "Ihre Website taucht bei Google gar nicht auf? So finden Sie den Grund", href: "/ratgeber/website-nicht-bei-google-gefunden" },
      },
      {
        heading: "Die Website muss Vertrauen schaffen und den Anruf leicht machen",
        paragraphs: [
          "Ein potenzieller Kunde entscheidet in wenigen Sekunden, ob ein Betrieb seriös wirkt. Echte Fotos von der Arbeit und vom Team, klar benannte Leistungen, das Einsatzgebiet und sichtbare Bewertungen schaffen dieses Vertrauen schneller als jeder Werbespruch.",
          "Genauso wichtig ist, dass die Kontaktaufnahme kinderleicht ist. Die Telefonnummer gehört gut sichtbar nach oben, auf dem Handy als anklickbarer Button. Ein kurzes Anfrageformular und ein WhatsApp-Kontakt fangen die Interessenten ab, die lieber schreiben als anrufen.",
        ],
        bullets: [
          "Telefonnummer oben, auf dem Handy direkt anklickbar",
          "Leistungen und Einsatzgebiet klar benennen",
          "Echte Fotos statt Stockbilder",
          "Kurzes Anfrageformular, das zuverlässig ankommt",
        ],
      },
      {
        heading: "Bewertungen entscheiden den Auftrag",
        paragraphs: [
          "Beim Handwerk geht es um Vertrauen, und Bewertungen sind der schnellste Vertrauensbeweis. Ein Betrieb mit vielen aktuellen, guten Bewertungen wird deutlich häufiger angerufen als einer ohne, selbst bei gleicher Qualität der Arbeit.",
          "Machen Sie es sich zur Gewohnheit, nach jedem erledigten Auftrag um eine kurze Bewertung zu bitten. Ein direkter Link per WhatsApp oder auf der Rechnung senkt die Hürde. So wächst Ihre Reputation stetig, statt zufällig.",
        ],
      },
      {
        heading: "Am Bau läuft die Vergabe anders als beim Privatkunden",
        paragraphs: [
          "Wer hauptsächlich für Privatkunden arbeitet, lebt von lokaler Sichtbarkeit und Bewertungen. Wer dagegen für Bauunternehmen und Generalunternehmer arbeitet, wird nach anderen Kriterien ausgewählt: Gewerke, Einsatzgebiet, Kapazität und die Nachweise, die vor der Beauftragung abgefragt werden.",
          "Für Gewerke wie Trockenbau und Innenausbau sind das zwei getrennte Wege, die sich beide lohnen. Wie die Vergabe dort abläuft und was ein Bauleiter sehen will, bevor er anfragt, steht im eigenen Leitfaden dazu.",
        ],
        link: { label: "Aufträge im Trockenbau und Innenausbau gewinnen", href: "/ratgeber/auftraege-trockenbau-innenausbau" },
      },
      {
        heading: "Anfragen dürfen nicht verloren gehen",
        paragraphs: [
          "Der beste Auftritt nützt nichts, wenn Anfragen im Postfach untergehen. Eine saubere Anfrage-Strecke sorgt dafür, dass jede Anfrage sofort ankommt, idealerweise gleichzeitig per E-Mail und in einer einfachen Übersicht, damit nichts vergessen wird. Wer schnell zurückruft, gewinnt den Auftrag oft schon allein durch das Tempo.",
          "Am Telefon passiert dasselbe: Wer auf der Baustelle steht, verpasst Anrufe, und viele Anrufer probieren es einfach beim nächsten Betrieb. Ein KI Telefonassistent für Handwerker nimmt diese Anrufe an, wenn Sie nicht rangehen können, fragt Anliegen, Einsatzort und Dringlichkeit ab und schickt Ihnen die Anfrage sofort aufs Handy.",
          "Und nicht jede Anfrage lohnt sich. Wer vor dem Rückruf weiß, was gemacht werden soll und wo, spart viel Zeit. Wie Sie Anfragen mit festen Regeln und einer einfachen Bewertung in Grün, Gelb und Rot sortieren, steht im Ratgeber zum Filtern von Anfragen.",
        ],
        links: [
          { label: "Zu viele unpassende Anfragen? So filtern Handwerker die lohnenden Aufträge raus", href: "/ratgeber/handwerker-anfragen-filtern" },
          { label: "Website für Handwerker erstellen lassen: Aufbau, Ablauf und Preis", href: "/website-fuer-handwerker" },
          { label: "KI Telefonassistent für Handwerker: kein verpasster Anruf mehr", href: "/ki-telefonassistent-handwerker" },
        ],
      },
    ],
    faqs: [
      {
        q: "Was gehört zur Kundengewinnung im Handwerk?",
        a: "Alle Wege, über die neue Auftraggeber auf Ihren Betrieb aufmerksam werden und Kontakt aufnehmen: Empfehlungen, das Google-Unternehmensprofil, die eigene Website, Bewertungen, die aktive Ansprache gewerblicher Auftraggeber sowie Portale und Werbung. Bei den meisten Betrieben tragen zwei oder drei dieser Wege den Großteil der Aufträge.",
      },
      {
        q: "Wie funktioniert Kundenakquise für Handwerker?",
        a: "Am besten bei gewerblichen Auftraggebern wie Hausverwaltungen, Bauträgern und Generalunternehmern: den richtigen Ansprechpartner finden, sich kurz mit Leistungen, Einsatzgebiet und Referenzen vorstellen und nach einigen Wochen freundlich nachfassen. Die Website muss dabei zeigen, was der Angesprochene prüft.",
      },
      {
        q: "Lohnt es sich, Leads für Handwerker zu kaufen?",
        a: "Als Ergänzung in ruhigen Phasen kann es sich lohnen, als einzige Quelle eher nicht. Gekaufte Anfragen gehen oft an mehrere Betriebe gleichzeitig, und die Kosten laufen weiter, solange Sie das Portal nutzen. Anfragen über die eigene Website und das Google-Profil kommen nur zu Ihnen.",
      },
      {
        q: "Wie mache ich meinen Handwerksbetrieb bekannter?",
        a: "Durch Wiederholung in Ihrer Gegend: beschriftete Fahrzeuge, Bauschilder, ein gepflegtes Google-Profil mit aktuellen Fotos, regelmäßige Bewertungen und einheitliche Einträge in Branchenverzeichnissen. Wer Ihren Namen dann googelt, sollte eine aktuelle Website finden.",
      },
      {
        q: "Brauche ich als Handwerker überhaupt eine Website, wenn ich von Empfehlungen lebe?",
        a: "Ja, gerade dann. Wer eine Empfehlung bekommt, prüft Sie heute trotzdem online, bevor er anruft. Ohne aktuellen Auftritt entsteht Zweifel. Eine Website bestätigt die Empfehlung und fängt zusätzlich die vielen Menschen ab, die direkt online nach einem Betrieb suchen.",
      },
      {
        q: "Wie werde ich bei Google in meiner Region gefunden?",
        a: "Durch ein vollständiges Google-Unternehmensprofil, eine Website, die Leistung und Einsatzgebiet klar benennt, und einheitliche Kontaktdaten über alle Plattformen hinweg. Regelmäßige, gute Bewertungen verstärken die lokale Platzierung zusätzlich.",
      },
      {
        q: "Was bringt schneller neue Aufträge, SEO oder Werbung?",
        a: "Werbung wie Google Ads bringt sofort Anfragen, kostet aber laufend Geld. Lokale Suchmaschinenoptimierung wirkt langsamer, dafür nachhaltig und ohne Klickkosten. In der Praxis ist oft eine Kombination sinnvoll: Ads für den schnellen Start, SEO für die dauerhafte Sichtbarkeit.",
      },
    ],
    related: [
      { label: "Website für Handwerker", href: "/website-fuer-handwerker" },
      { label: "Aufträge im Trockenbau und Innenausbau gewinnen", href: "/ratgeber/auftraege-trockenbau-innenausbau" },
      { label: "Website für Schweißer", href: "/webseite-fuer-schweisser" },
      { label: "Website für Hausmeisterservice", href: "/webseite-fuer-hausmeisterservice" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
    angebot: {
      titel: "Sie wollen mehr Aufträge über Ihre Website?",
      text:
        "Wir sehen uns Ihren Auftritt kostenlos an und sagen Ihnen ehrlich, ob Interessenten Sie finden, ob sie Ihnen vertrauen und ob der Weg zur Anfrage leicht genug ist. Alles läuft aus der Ferne, Sie brauchen nur Ihre Adresse.",
      punkte: [
        "Kostenlose und unverbindliche Prüfung Ihres Auftritts",
        "Abstimmung komplett per Telefon, WhatsApp und Videocall",
        "Rückmeldung innerhalb von 24 Stunden",
      ],
      pruefung: { label: "Website kostenlos prüfen lassen", href: "/analyse/kunden-gewinnen-handwerk" },
      telefon: true,
      cta: { label: "Oder gleich einen kostenlosen Entwurf anfordern", href: "/website-fuer-handwerker#anfrage" },
    },
  },

  {
    slug: "auftraege-gebaeudereinigung",
    category: "Branchen",
    title: "Rahmenverträge in der Gebäudereinigung: wie Auftraggeber entscheiden",
    metaTitle: "Rahmenverträge Gebäudereinigung: so wird vergeben | Ratgeber",
    description:
      "Wie Hausverwaltungen, Objektbetreuer und Gewerbekunden Reinigungsaufträge vergeben: welche Nachweise sie prüfen, wie Angebote verglichen werden.",
    datePublished: "2026-08-02",
    dateModified: "2026-11-11",
    readingTime: "6 Min.",
    intro: [
      "Die Gebäudereinigung ist ein hart umkämpfter Markt, und viele Aufträge, besonders die lukrativen mit Gewerbekunden und Rahmenverträgen, werden heute online angebahnt. Hausverwaltungen, Büros und Praxen suchen ihren Dienstleister zunehmend über Google, statt in die Zeitung zu schauen.",
      "Wer hier sichtbar ist und einen professionellen Eindruck macht, kommt an genau die Anfragen, die sich lohnen. Dieser Leitfaden zeigt, worauf es ankommt.",
    ],
    sections: [
      {
        heading: "Für die richtigen Suchbegriffe sichtbar sein",
        paragraphs: [
          "Auftraggeber suchen selten allgemein, sondern konkret: Gebäudereinigung Frankfurt, Büroreinigung in der Nähe oder Unterhaltsreinigung Rhein-Main. Ihre Website und Ihr Google-Profil sollten genau diese Leistungen und Regionen klar benennen, damit Sie bei diesen Suchen erscheinen.",
          "Wichtig ist, die einzelnen Leistungen sauber zu trennen: Unterhaltsreinigung, Grundreinigung, Fensterreinigung, Bauendreinigung. Je klarer eine Seite eine bestimmte Leistung bedient, desto besser findet Google sie und desto passender ist die Anfrage.",
        ],
      },
      {
        heading: "Seriosität sichtbar machen",
        paragraphs: [
          "Gewerbliche Auftraggeber vergeben Reinigungsaufträge oft langfristig und achten deshalb genau auf Seriosität. Eine professionelle Website mit echten Referenzen, klar benannten Leistungen, Angaben zu Versicherung und Zuverlässigkeit sowie sichtbaren Bewertungen hebt Sie von Anbietern ab, die nur mit dem Preis werben.",
          "Zeigen Sie, dass Sie auch größere Objekte zuverlässig betreuen. Referenzen von Büros, Praxen oder Wohnanlagen wirken bei Entscheidern stärker als jede Selbstbeschreibung.",
        ],
      },
      {
        heading: "Bewertungen und Empfehlungen gezielt aufbauen",
        paragraphs: [
          "Auch im B2B-Geschäft schauen Entscheider auf Bewertungen. Ein Betrieb mit vielen positiven Rückmeldungen wirkt verlässlich und wird eher zur Angebotsabgabe eingeladen. Bitten Sie zufriedene Auftraggeber aktiv um eine kurze Bewertung, am besten mit einem direkten Link, der die Sache in einer Minute erledigt.",
        ],
      },
      {
        heading: "Anfragen schnell und professionell bearbeiten",
        paragraphs: [
          "Gerade bei Gewerbeanfragen zählt Reaktionsgeschwindigkeit. Wer innerhalb weniger Stunden ein sauberes Angebot liefert, während die Konkurrenz Tage braucht, gewinnt den Auftrag oft allein dadurch. Eine zuverlässige Anfrage-Strecke, bei der jede Anfrage sofort ankommt, ist deshalb bares Geld wert.",
          "Gerade während einer Reinigung bleibt das Handy oft in der Tasche. Ein KI Telefonassistent nimmt solche Anrufe an, fragt nach Objekt, Fläche und gewünschtem Turnus und schickt Ihnen die Anfrage bewertet aufs Handy. So sehen Sie sofort, ob eine Unterhaltsreinigung im Büro oder eine einmalige Kleinigkeit wartet.",
        ],
        link: { label: "So sieht eine Website für Gebäudereinigung aus, die Anfragen bringt", href: "/webseite-fuer-gebaeudereinigung" },
        links: [{ label: "KI Telefonassistent: Anfragen annehmen und bewerten lassen", href: "/ki-telefonassistent-handwerker" }],
      },
    ],
    faqs: [
      {
        q: "Wie komme ich als Gebäudereiniger an Gewerbekunden?",
        a: "Über gezielte lokale Sichtbarkeit für Begriffe wie Büroreinigung oder Gebäudereinigung plus Ort, eine seriöse Website mit Referenzen und schnelle, professionelle Angebote. Gewerbliche Auftraggeber suchen zunehmend online und achten stark auf einen vertrauenswürdigen Auftritt.",
      },
      {
        q: "Sollte ich jede Reinigungsleistung einzeln auf der Website darstellen?",
        a: "Ja. Wenn Unterhaltsreinigung, Grundreinigung, Fenster- und Bauendreinigung jeweils klar beschrieben sind, findet Google die passende Seite zur jeweiligen Suche besser und die eingehenden Anfragen sind konkreter und passender.",
      },
      {
        q: "Wie wichtig sind Bewertungen im B2B-Geschäft?",
        a: "Sehr wichtig. Auch Entscheider in Hausverwaltungen und Unternehmen prüfen Bewertungen, bevor sie einen Dienstleister zur Angebotsabgabe einladen. Regelmäßige, gute Bewertungen erhöhen Ihre Chancen deutlich.",
      },
    ],
    related: [
      { label: "Website für Gebäudereinigung", href: "/webseite-fuer-gebaeudereinigung" },
      { label: "Website für Hausmeisterservice", href: "/webseite-fuer-hausmeisterservice" },
      { label: "Lokale Suchmaschinenoptimierung", href: "/suchmaschinenoptimierung" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "kundinnen-gewinnen-kosmetikstudio",
    category: "Branchen",
    title: "Terminbuchung, Instagram und Bewertungen im Kosmetikstudio",
    metaTitle: "Terminbuchung und Instagram im Kosmetikstudio | Ratgeber",
    description:
      "Wie Online-Terminbuchung, Instagram und Bewertungen im Termingeschäft zusammenspielen und welche Reihenfolge im Studioalltag wirklich funktioniert.",
    datePublished: "2026-08-10",
    dateModified: "2026-08-25",
    readingTime: "6 Min.",
    intro: [
      "Die meisten Kundinnen suchen ihr nächstes Kosmetikstudio heute genauso wie ein Restaurant oder einen Handwerksbetrieb: Sie googeln Kosmetikerin in der Nähe oder Kosmetikstudio plus Ort und entscheiden innerhalb weniger Sekunden, wen sie kontaktieren. Wer hier nicht auftaucht oder unprofessionell wirkt, verliert die Kundin an das Studio nebenan.",
      "Viele Kosmetikerinnen bauen ihre Präsenz vor allem auf Instagram auf. Das funktioniert gut für die Community, aber wer über Google sucht, landet oft in einer Sackgasse: kein Link, keine Öffnungszeiten, keine Möglichkeit, direkt einen Termin zu buchen. Genau diese Lücke schließt eine eigene Website.",
    ],
    sections: [
      {
        heading: "Instagram reicht allein nicht aus",
        paragraphs: [
          "Instagram ist gut geeignet, um Ergebnisse zu zeigen und eine Community aufzubauen, aber es ist keine Visitenkarte für die Google-Suche. Wer Kosmetikstudio Aschaffenburg oder Wimpernverlängerung in der Nähe sucht, bekommt in erster Linie Websites angezeigt, keine Instagram-Profile. Ohne eigene Website sind Sie für diese Suchenden praktisch unsichtbar.",
          "Eine Website und ein Instagram-Profil ergänzen sich am besten: Instagram für Reichweite und Inspiration, die Website als fester Anlaufpunkt, über den neue Kundinnen Sie finden und direkt einen Termin buchen können.",
        ],
      },
      {
        heading: "Online-Terminbuchung ist der größte Hebel",
        paragraphs: [
          "Kaum etwas kostet in einem Kosmetikstudio mehr Zeit als die Terminvergabe per Anruf oder Instagram-Nachricht, gerade während einer laufenden Behandlung. Eine Online-Terminbuchung, die rund um die Uhr erreichbar ist, nimmt Ihnen diese Arbeit ab und macht es Kundinnen leicht, spontan einen freien Termin zu finden, auch abends oder am Wochenende, wenn Sie selbst nicht erreichbar sind.",
          "Studios mit Online-Buchung wirken zudem professioneller und moderner, was gerade bei neuen Kundinnen den Ausschlag geben kann.",
        ],
        bullets: [
          "Rund um die Uhr buchbar, auch außerhalb der Öffnungszeiten",
          "Weniger Zeitaufwand für Terminabsprachen per Telefon oder DM",
          "Weniger verpasste Anrufe während laufender Behandlungen",
          "Wirkt professioneller auf neue Kundinnen",
        ],
      },
      {
        heading: "Vorher-Nachher-Bilder und Bewertungen schaffen Vertrauen",
        paragraphs: [
          "In der Kosmetik entscheidet Vertrauen über die Terminbuchung, schließlich geht es um das eigene Gesicht oder den eigenen Körper. Echte Vorher-Nachher-Bilder und Fotos aus dem Studio zeigen die Qualität der Arbeit überzeugender als jede Beschreibung.",
          "Genauso wichtig sind Google-Bewertungen. Bitten Sie zufriedene Kundinnen direkt nach der Behandlung um eine kurze Bewertung, am besten mit einem Link, den sie in einer Minute ausfüllen können. Viele aktuelle Bewertungen wirken auf neue Kundinnen und auf Google gleichermaßen überzeugend.",
        ],
      },
      {
        heading: "Bei Google in Ihrer Stadt gefunden werden",
        paragraphs: [
          "Ein vollständiges Google-Unternehmensprofil mit korrekten Öffnungszeiten, Adresse und Fotos ist die Basis. Ihre Website sollte zusätzlich klar benennen, welche Behandlungen Sie anbieten und in welcher Stadt oder welchem Stadtteil, damit Sie bei lokalen Suchen wie Kosmetikstudio Frankfurt oder Permanent Make-up in der Nähe erscheinen.",
          "Das gilt für alle Beauty-Bereiche gleichermaßen, ob Kosmetik, Nagelstudio, Wimpernverlängerung, Permanent Make-up, Fußpflege oder Waxing. Je klarer eine Seite die eigenen Leistungen und den Standort benennt, desto passender sind die Anfragen, die ankommen.",
        ],
        link: { label: "Website für Kosmetikstudios mit Online-Terminbuchung", href: "/webseite-fuer-kosmetikstudio" },
      },
    ],
    faqs: [
      {
        q: "Reicht Instagram nicht auch ohne eigene Website?",
        a: "Für die Community ja, für die Google-Suche nicht. Wer online nach einem Kosmetikstudio in seiner Nähe sucht, findet dabei fast ausschließlich Websites, keine Instagram-Profile. Eine eigene Website macht Sie zusätzlich über Google auffindbar und lässt Kundinnen direkt einen Termin buchen.",
      },
      {
        q: "Wie wichtig ist eine Online-Terminbuchung wirklich?",
        a: "Sehr wichtig. Die Online-Terminbuchung ist rund um die Uhr erreichbar, auch wenn Sie gerade eine Kundin behandeln, und nimmt Ihnen viele Anrufe und Nachrichten ab. Für Kundinnen ist es außerdem bequemer, selbst einen freien Termin auszuwählen.",
      },
      {
        q: "Welche Rolle spielen Bewertungen für ein Kosmetikstudio?",
        a: "Eine große. Kosmetik ist eine Vertrauensfrage, und aktuelle Google-Bewertungen mit echten Erfahrungen überzeugen unentschlossene Kundinnen schneller als jede Werbeaussage. Bitten Sie deshalb nach jeder Behandlung aktiv um eine kurze Bewertung.",
      },
    ],
    related: [
      { label: "Website für Kosmetikstudio", href: "/webseite-fuer-kosmetikstudio" },
      { label: "Google-Bewertungen und mehr Kunden", href: "/ratgeber/google-bewertungen-mehr-kunden" },
      { label: "Lokale SEO", href: "/ratgeber/lokale-seo-google-maps" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "auftraege-hausmeisterservice",
    category: "Branchen",
    title: "Ausschreibungen für Hausmeisterdienstleistungen: wo sie stehen und wie Sie sich bewerben",
    metaTitle: "Ausschreibungen für Hausmeisterdienste finden | Ratgeber",
    description:
      "Wo Ausschreibungen für Hausmeisterdienstleistungen veröffentlicht werden, welche Unterlagen Verwalter erwarten und woran Bewerbungen scheitern.",
    datePublished: "2026-08-11",
    dateModified: "2026-11-11",
    readingTime: "9 Min.",
    intro: [
      "Ein Hausmeisterservice lebt selten von einmaligen Aufträgen. Das Geschäft, das wirklich trägt, sind laufende Objektbetreuungen: eine Wohnanlage, ein Bürogebäude, mehrere Objekte einer Hausverwaltung, betreut über Jahre. Genau diese Verträge werden heute zunehmend online angebahnt.",
      "Die Menschen, die darüber entscheiden, sind aber keine Privatleute. Es sind Hausverwalter, WEG-Verwalter und Objektmanager, die nach einem verlässlichen Partner für eine Dauerlösung suchen. Diese ticken anders als jemand, der kurzfristig einen Handwerker braucht, und darauf sollte Ihr Auftritt eingestellt sein.",
    ],
    sections: [
      {
        heading: "Wo Ausschreibungen für Hausmeisterdienstleistungen veröffentlicht werden",
        paragraphs: [
          "Öffentlich ausgeschrieben werden Hausmeisterdienste vor allem von Kommunen, Schulträgern, Landesbetrieben und öffentlichen Wohnungsunternehmen. Diese Bekanntmachungen stehen auf Vergabeplattformen wie service.bund.de, dem Deutschen Vergabeportal und den Portalen der Länder, größere Aufträge oberhalb der EU-Schwellenwerte zusätzlich im europäischen Amtsblatt auf ted.europa.eu.",
          "Private Hausverwaltungen und Eigentümergemeinschaften schreiben dagegen fast nie öffentlich aus. Sie holen in der Regel mehrere Vergleichsangebote ein, und bei einer Eigentümergemeinschaft entscheidet danach die Eigentümerversammlung. Wer hier mitbieten will, muss der Verwaltung bekannt sein, bevor sie die Angebote anfragt.",
          "Damit Sie nicht täglich suchen müssen, legen Sie auf den Vergabeplattformen einen Suchauftrag an. Sinnvolle Begriffe sind Hausmeisterdienste, Hausmeisterleistungen, Objektbetreuung, Winterdienst und Grünflächenpflege, jeweils kombiniert mit Ihrer Region. Neue Bekanntmachungen kommen dann per E-Mail.",
        ],
      },
      {
        heading: "Welche Unterlagen Verwalter und Vergabestellen erwarten",
        paragraphs: [
          "Ob öffentlich oder privat, die Fragen sind dieselben: Ist der Betrieb echt, ist er versichert, zahlt er seine Abgaben, und hat er so etwas schon gemacht. Wer diese Unterlagen griffbereit hat, kann innerhalb weniger Tage ein vollständiges Angebot abgeben, und genau daran scheitern viele Mitbewerber.",
        ],
        bullets: [
          "Gewerbeanmeldung oder Handelsregisterauszug",
          "Nachweis der Betriebshaftpflichtversicherung mit Deckungssummen",
          "Unbedenklichkeitsbescheinigungen von Finanzamt, Krankenkasse und Berufsgenossenschaft",
          "Referenzen vergleichbarer Objekte mit Ansprechpartner",
          "Angaben zu Personal, Erreichbarkeit und Vertretung bei Krankheit oder Urlaub",
          "Bei öffentlichen Vergaben die geforderten Eigenerklärungen, oberhalb der EU-Schwellenwerte oft als Einheitliche Europäische Eigenerklärung",
        ],
      },
      {
        heading: "Einmal prüfen lassen, öfter bieten: die Präqualifikation",
        paragraphs: [
          "Wer regelmäßig bei öffentlichen Ausschreibungen für Dienstleistungen mitbietet, kann sich in das Amtliche Verzeichnis präqualifizierter Unternehmen eintragen lassen, das die Industrie- und Handelskammern führen. Die Eignungsnachweise werden dann einmal geprüft, und bei jeder Bewerbung genügt der Verweis auf den Eintrag statt eines neuen Stapels Papier.",
          "Für einen Betrieb, der nur ab und zu öffentlich anbietet, lohnt sich der Aufwand meist nicht. Sobald öffentliche Objekte ein fester Teil des Geschäfts werden sollen, spart der Eintrag bei jeder einzelnen Bewerbung Zeit.",
        ],
      },
      {
        heading: "Woran Bewerbungen auf Hausmeister-Ausschreibungen scheitern",
        paragraphs: [
          "Die meisten Angebote verlieren nicht am Preis, sondern an Formfehlern und an einer Kalkulation, die beim ersten Winter nicht aufgeht. Diese Punkte sollten Sie vor jeder Abgabe prüfen:",
        ],
        bullets: [
          "Frist verpasst oder Unterlagen unvollständig, damit ist das Angebot raus, bevor es gelesen wird",
          "Leistungsverzeichnis nicht vollständig bepreist, auch einzelne leere Positionen können zum Ausschluss führen",
          "Angebotene Objektbesichtigung ausgelassen und deshalb Flächen, Wege oder Zugänge falsch eingeschätzt",
          "Winterdienst ohne Bereitschaftszeiten kalkuliert, die frühmorgens und am Wochenende anfallen",
          "Keine Aussage dazu, wer bei Krankheit oder Urlaub übernimmt",
        ],
      },
      {
        heading: "Wer wirklich sucht, ist die Hausverwaltung",
        paragraphs: [
          "Wer einen Hausmeisterservice sucht, sucht meistens beruflich: eine Verwaltung, die ein neues Objekt übernommen hat, ein WEG-Beirat, der mit dem bisherigen Dienstleister unzufrieden ist, oder ein Gewerbebetrieb, der die Betreuung auslagern will. Diese Personen vergleichen nüchtern und entscheiden für längere Zeit.",
          "Das ändert die Ansprache. Statt Werbesprüchen zählen konkrete Angaben: welche Objektarten Sie betreuen, wie groß Ihre Kapazität ist, welche Leistungen zum Grundpaket gehören und wie eine Zusammenarbeit praktisch abläuft. Wer diese Fragen auf seiner Website schon beantwortet, wird angerufen. Wer sie offenlässt, fällt aus der engeren Auswahl.",
        ],
        bullets: [
          "Objektarten klar benennen: Wohnanlagen, WEG, Büro- und Gewerbeobjekte",
          "Einsatzgebiet und Kapazität angeben, damit die Anfrage passt",
          "Grundpaket und Zusatzleistungen unterscheidbar darstellen",
          "Ablauf einer Zusammenarbeit in wenigen Schritten erklären",
        ],
      },
      {
        heading: "Das breite Leistungsspektrum ist Chance und Problem zugleich",
        paragraphs: [
          "Ein Hausmeisterservice macht selten nur eine Sache. Grünpflege, Winterdienst, Treppenhausreinigung, Kleinreparaturen, Müllmanagement, Kontrollgänge, oft noch mehr. Das ist ein Vorteil im Gespräch, aber online wird es zum Problem, wenn alles in einem einzigen Absatz zusammengefasst wird.",
          "Google kann eine Seite nur dann für eine bestimmte Suche anzeigen, wenn diese Leistung dort klar und ausführlich genug vorkommt. Wer Winterdienst, Grünpflege und Treppenhausreinigung jeweils sichtbar und mit eigenen Worten beschreibt, wird für all diese Suchen gefunden. Wer nur allgemein von Objektbetreuung spricht, für keine davon.",
        ],
      },
      {
        heading: "Zuverlässigkeit ist Ihr eigentliches Verkaufsargument",
        paragraphs: [
          "Bei der Objektbetreuung geht es weniger um Perfektion als um Verlässlichkeit. Eine Verwaltung will nicht hinterhertelefonieren müssen. Was sie überzeugt, sind Dinge, die andere Anbieter oft gar nicht erwähnen: dass Sie erreichbar sind, dass bei Krankheit oder Urlaub eine Vertretung übernimmt, dass Sie versichert sind und dass Beschwerden schnell bearbeitet werden.",
          "Diese Punkte gehören sichtbar auf die Website, nicht ins Kleingedruckte, denn sie beantworten genau die Sorge, die ein Entscheider hat, bevor er eine Betreuung über Jahre vergibt.",
          "Zuverlässigkeit beginnt am Telefon. Wer eine Verwaltung zweimal nicht erreicht, verliert ihr Vertrauen, auch wenn die Arbeit vor Ort stimmt. Ein KI Telefonassistent nimmt an, wenn Sie im Objekt beschäftigt sind, und zeigt Ihnen, welche Anfrage eilt und welche ein neuer Dauerauftrag sein kann.",
        ],
        links: [{ label: "KI Telefonassistent für Handwerker und Dienstleister", href: "/ki-telefonassistent-handwerker" }],
      },
      {
        heading: "Hausmeisterservice Aufträge ohne Ausschreibung: Verwaltungen direkt ansprechen",
        paragraphs: [
          "Der größere Teil der Objekte wird gar nicht ausgeschrieben, sondern unter Verwaltungen weitergegeben, die einen Dienstleister kennen. In diese Runde kommen Sie durch eine kurze, sachliche Vorstellung bei den Hausverwaltungen Ihrer Region: welche Objektarten Sie betreuen, in welchem Gebiet, mit wie vielen Leuten und wie Sie Vertretung und Erreichbarkeit regeln.",
          "Der Zeitpunkt zählt. Verträge werden oft zum Jahresende gekündigt oder verlängert, und Winterdienst wird im Spätsommer vergeben. Wer sich vorher meldet und eine Website hat, auf der genau diese Angaben stehen, ist bei der nächsten Vergleichsanfrage dabei.",
        ],
        link: { label: "Website für Hausmeisterservice: was Hausverwaltungen darauf suchen", href: "/webseite-fuer-hausmeisterservice" },
      },
      {
        heading: "Saisonale Suchen sind planbare Auftragschancen",
        paragraphs: [
          "Anders als in vielen Branchen ist die Nachfrage beim Hausmeisterservice stark saisonal. Nach Winterdienst wird ab dem Spätsommer gesucht, wenn Verwaltungen die kommende Saison planen, nicht erst beim ersten Schnee. Grünpflege und Heckenschnitt werden im Frühjahr angefragt.",
          "Wer diese Leistungen ganzjährig gut auffindbar auf der Website hat, ist da, wenn die Suche losgeht. Denn bis Google eine Seite kennt und einordnet, vergehen Wochen. Erst im Oktober an den Winterdienst zu denken, ist zu spät.",
        ],
        link: { label: "Website für Hausmeisterservice: was Hausverwaltungen darauf suchen", href: "/webseite-fuer-hausmeisterservice" },
      },
    ],
    faqs: [
      {
        q: "Wo finde ich Ausschreibungen für Hausmeisterdienstleistungen?",
        a:
          "Öffentliche Auftraggeber wie Kommunen, Schulträger und öffentliche Wohnungsunternehmen veröffentlichen auf Vergabeplattformen wie service.bund.de, dem Deutschen Vergabeportal und den Portalen der Länder, große Aufträge zusätzlich auf ted.europa.eu. Private Hausverwaltungen schreiben selten öffentlich aus und holen stattdessen Vergleichsangebote bei Betrieben ein, die sie kennen.",
      },
      {
        q: "Welche Unterlagen brauche ich, um mich als Hausmeisterservice zu bewerben?",
        a:
          "Üblich sind Gewerbeanmeldung oder Handelsregisterauszug, ein Nachweis der Betriebshaftpflicht, Unbedenklichkeitsbescheinigungen von Finanzamt, Krankenkasse und Berufsgenossenschaft, Referenzen vergleichbarer Objekte sowie Angaben zu Personal und Vertretung. Bei öffentlichen Vergaben kommen die geforderten Eigenerklärungen dazu.",
      },
      {
        q: "Wie bekomme ich als Hausmeisterservice Aufträge ohne Ausschreibung?",
        a:
          "Indem Sie sich bei den Hausverwaltungen Ihrer Region kurz und sachlich vorstellen, am besten vor dem Jahreswechsel und vor der Winterdienst-Saison, und eine Website haben, auf der Objektarten, Einsatzgebiet, Kapazität und Vertretungsregelung stehen. Die meisten Objekte werden über Vergleichsangebote vergeben, nicht über öffentliche Ausschreibungen.",
      },
      {
        q: "Wie komme ich als Hausmeisterservice an Hausverwaltungen?",
        a: "Über eine Website, die gezielt auf Entscheider ausgerichtet ist: betreute Objektarten, Leistungsumfang, Einsatzgebiet, Erreichbarkeit und Vertretungsregelung klar benannt, dazu Referenzen von vergleichbaren Objekten. Verwaltungen suchen zunehmend online und wählen nach Verlässlichkeit aus, nicht nach dem lautesten Werbespruch.",
      },
      {
        q: "Soll ich jede Leistung einzeln auf der Website beschreiben?",
        a: "Ja. Winterdienst, Grünpflege, Treppenhausreinigung und Kleinreparaturen sollten jeweils erkennbar und mit eigenen Worten beschrieben sein. Nur dann kann Google Ihre Seite bei der jeweiligen Suche anzeigen, und die Anfragen passen besser zu dem, was Sie tatsächlich anbieten.",
      },
      {
        q: "Wann sollte ich Winterdienst auf der Website sichtbar machen?",
        a: "Deutlich vor der Saison, idealerweise ganzjährig. Verwaltungen planen den Winterdienst oft schon im Spätsommer, und Google braucht ohnehin einige Wochen, bis eine Seite gut eingeordnet ist. Wer erst im Oktober anfängt, verpasst die Anfragen.",
      },
    ],
    related: [
      { label: "Website für Hausmeisterservice", href: "/webseite-fuer-hausmeisterservice" },
      { label: "Mehr Aufträge für die Gebäudereinigung", href: "/ratgeber/auftraege-gebaeudereinigung" },
      { label: "Lokale SEO", href: "/ratgeber/lokale-seo-google-maps" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
    angebot: {
      titel: "Sie führen einen Hausmeisterservice?",
      text:
        "Hausverwaltungen prüfen vor jeder Vergabe, wer verlässlich wirkt, und zwar zuerst online. Wir bauen Hausmeisterdiensten Websites mit Leistungsübersicht, Einsatzgebiet und klarer Vertretungsregelung, so wie Verwalter danach suchen. Den ersten Entwurf sehen Sie vorab und kostenlos.",
      punkte: [
        "Kostenloser Entwurf vorab, Entscheidung erst danach",
        "Abstimmung komplett per Telefon, WhatsApp und Videocall",
        "Rückmeldung innerhalb von 24 Stunden",
      ],
      cta: { label: "Kostenlosen Entwurf anfordern", href: "/webseite-fuer-hausmeisterservice#anfrage" },
    },
  },

  {
    slug: "auftraege-schweisser-metallbau",
    category: "Branchen",
    title: "Aufträge im Metallbau gewinnen: wie Industrie und Handel ihre Aufträge vergeben",
    metaTitle: "Metallbau Aufträge gewinnen: so vergibt die Industrie",
    description:
      "Wie Metallbauer, Stahlbauer und Metallverarbeiter an Aufträge kommen: wie die Industrie vergibt, wo Ausschreibungen stehen und was auf die Website gehört.",
    datePublished: "2026-08-11",
    dateModified: "2026-12-12",
    readingTime: "12 Min.",
    intro: [
      "Neue Aufträge im Metallbau kommen über drei Wege: über Stammkunden und Empfehlungen, über Einkäufer, die gezielt nach einem Verfahren oder Bauteil suchen und dabei auf Ihren Betrieb stoßen, und über öffentliche Ausschreibungen. Die wenigsten Industrieaufträge landen auf einem Portal. Dieser Ratgeber zeigt, wie Industrie und Handel Aufträge im Metallbau, im Stahlbau und in der Metallverarbeitung tatsächlich vergeben, welche Nachweise dabei verlangt werden und was davon auf Ihre Website gehört.",
      "Schweißen ist eine Leistung, die kaum jemand beurteilen kann, bevor sie fertig ist. Weder der Industriekunde, der eine Reparatur an einer Anlage braucht, noch der Hausbesitzer, der ein Geländer will, kann von außen erkennen, ob eine Naht sauber ausgeführt wurde. Beide entscheiden deshalb nach dem, was sie sehen können, und das ist heute meistens die Website.",
      "Die Besonderheit bei Schweißfachbetrieben: Es sind zwei völlig verschiedene Kundengruppen, die auch völlig verschieden suchen. Wer beide bedienen will, muss beide sichtbar ansprechen.",
    ],
    sections: [
      {
        heading: "Wie ein Auftrag im Metallbau tatsächlich vergeben wird",
        paragraphs: [
          "In der Industrie läuft die Vergabe selten über eine offene Ausschreibung. Der Einkauf oder die Instandhaltung hat einen Bedarf, etwa eine Schweißbaugruppe, eine Reparatur oder eine Serie von Blechteilen, und fragt gezielt einige wenige Betriebe an. Wer auf dieser kurzen Liste nicht steht, erfährt von dem Auftrag gar nicht erst.",
          "Auf die Liste kommt ein Betrieb auf drei Wegen: weil er schon einmal geliefert hat, weil ihn jemand empfohlen hat, oder weil der Einkäufer ihn bei der Suche nach einem konkreten Verfahren oder Werkstoff gefunden hat. Danach folgt fast immer derselbe Ablauf: Anfrage mit Zeichnung, Angebot, Vergleich, häufig ein Probeauftrag, und erst dann die Aufnahme als freigegebener Lieferant.",
          "Für kleinere Betriebe ist der dritte Weg der einzige, den sie selbst in der Hand haben. Ein Einkäufer, der nach Lohnfertigung Edelstahl oder nach Reparaturschweißen in seiner Region sucht, muss auf eine Seite treffen, die genau diese Wörter verwendet und die Fragen beantwortet, die er ohnehin stellen würde.",
        ],
        bullets: [
          "Bedarf entsteht in Einkauf, Konstruktion oder Instandhaltung",
          "Angefragt werden wenige, bereits bekannte oder gezielt gesuchte Betriebe",
          "Verglichen werden Preis, Liefertermin, Nachweise und Erreichbarkeit",
          "Nach einem sauberen Probeauftrag folgt die Aufnahme als Lieferant",
        ],
      },
      {
        heading: "Mehr Aufträge im Metallbau: sieben Wege, die Sie selbst in der Hand haben",
        paragraphs: [
          "Nicht jeder Weg passt zu jedem Betrieb. Eine Schlosserei mit drei Leuten braucht etwas anderes als ein Stahlbauer mit eigener Montagekolonne. Die folgenden Wege sind nach Aufwand sortiert, vom kleinsten zum größten.",
          "Für die meisten kleineren Betriebe bringen die ersten Wege am schnellsten etwas, weil sie ohne Ausschreibungsunterlagen und ohne Vorleistung auskommen. Die öffentliche Vergabe lohnt sich meist erst als zweites Standbein, wenn die Abläufe im Betrieb sitzen.",
        ],
        bullets: [
          "Stammkunden gezielt nach Teilen und Baugruppen fragen, die sie bisher woanders fertigen lassen",
          "Größeren Stahl- und Metallbauern der Region Kapazität als Nachunternehmer für Werkstatt und Montage anbieten",
          "Die Instandhaltung von Industriebetrieben im Umkreis direkt anschreiben, mit einer kurzen Übersicht über Verfahren und Reaktionszeit",
          "Für jedes Verfahren, jeden Werkstoff und jede Bauteilart eine eigene Seite auf der Website anlegen, damit Einkäufer Sie bei ihrer Suche finden",
          "Das Google-Unternehmensprofil mit echten Fotos aus Werkstatt und Montage pflegen und zufriedene Kunden um eine Bewertung bitten",
          "Auf den Vergabeplattformen einen Suchauftrag für Stahl- und Metallbauarbeiten in Ihrer Region anlegen",
          "Eine Präqualifikation beantragen, sobald öffentliche Bauaufträge regelmäßig ein Thema sind",
        ],
      },
      {
        heading: "Welche Nachweise Einkäufer sehen wollen",
        paragraphs: [
          "Im gewerblichen Bereich entscheidet oft ein einziges Dokument darüber, ob ein Betrieb anbieten darf. Für tragende Bauteile aus Stahl und Aluminium ist das die Zertifizierung nach DIN EN 1090 mit der passenden Ausführungsklasse. Ohne sie darf ein tragendes Bauteil nicht mit CE-Kennzeichnung in Verkehr gebracht werden, und ein Einkäufer fragt deshalb gar nicht erst an.",
          "Dazu kommen gültige Schweißerprüfungen nach DIN EN ISO 9606, in vielen Betrieben ein Qualitätsnachweis nach DIN EN ISO 3834 und bei größeren Kunden ein Managementsystem nach ISO 9001. Wer für den Druckbehälterbau oder für Schienenfahrzeuge arbeitet, braucht die jeweils eigenen Zulassungen.",
          "Entscheidend ist, dass diese Nachweise auf der Website stehen, mit Geltungsbereich und am besten als Dokument zum Herunterladen. Ein Einkäufer, der drei Betriebe vergleicht, nimmt den, bei dem er nicht nachfragen muss.",
        ],
        hinweis: {
          text: "Stehen Ihre Nachweise, Verfahren und Werkstoffe so auf Ihrer Website, dass ein Einkäufer nicht nachfragen muss? Wir prüfen das kostenlos und sagen Ihnen ehrlich, was fehlt.",
          cta: { label: "Website kostenlos prüfen lassen", href: "/analyse/auftraege-schweisser-metallbau" },
        },
      },
      {
        heading: "Öffentliche Aufträge und Ausschreibungen für Schweißarbeiten",
        paragraphs: [
          "Anders läuft es bei Kommunen, Landesbetrieben und dem Bund. Dort werden Bauleistungen nach der VOB/A vergeben, Liefer- und Dienstleistungen nach der Unterschwellenvergabeordnung oder oberhalb der EU-Schwellenwerte nach der Vergabeverordnung. Veröffentlicht wird auf Vergabeplattformen wie service.bund.de, der e-Vergabe des Bundes oder dem Deutschen Vergabeportal, dazu auf den Portalen der Länder.",
          "Wer dort regelmäßig anbieten will, spart sich viel Papier mit einer Präqualifikation. Für Bauleistungen ist das der Eintrag im Präqualifikationsverzeichnis, mit dem die Eignungsnachweise einmal geprüft und danach nur noch per Nummer angegeben werden.",
          "Für viele kleine Betriebe lohnt sich die öffentliche Ausschreibung erst als zweites Standbein. Der Aufwand je Angebot ist hoch, und es gewinnt meist der günstigste Bieter. Als Subunternehmer eines größeren Stahlbauers kommt man oft leichter an dieselben Projekte.",
        ],
        link: { label: "Lohnschweißen: wie Sie an Aufträge aus der Industrie kommen", href: "/ratgeber/lohnschweissen-industrieauftraege" },
      },
      {
        heading: "Stahlbau Ausschreibungen finden, ohne jeden Tag zu suchen",
        paragraphs: [
          "Wer öffentliche Aufträge im Stahl- und Metallbau sucht, muss nicht täglich mehrere Portale durchsehen. Viele Vergabeplattformen bieten nach einer kostenlosen Registrierung einen Suchauftrag an: Sie hinterlegen Begriffe wie Stahlbau, Metallbau, Schlosserarbeiten oder Geländer und Ihre Region und bekommen neue Bekanntmachungen per E-Mail. Aufträge oberhalb der EU-Schwellenwerte erscheinen zusätzlich im europäischen Amtsblatt auf ted.europa.eu.",
          "Entscheidend ist die Auswahl. Lesen Sie bei jeder Bekanntmachung zuerst die Eignungsanforderungen und die Frist, bevor Sie die Leistungsbeschreibung durcharbeiten. Viele Ausschreibungen scheiden für einen kleinen Betrieb schon an Umfang, Termin oder geforderter Ausführungsklasse aus, und das sehen Sie in wenigen Minuten.",
          "Nebenbei lohnt der Blick darauf, wer einen Auftrag gewonnen hat. Wer einen größeren Stahlbauauftrag bekommen hat, sucht oft Nachunternehmer für Teilleistungen. Eine kurze, sachliche Anfrage beim Gewinner ist manchmal der leichtere Weg in dasselbe Projekt.",
        ],
      },
      {
        heading: "Ausschreibungen im Metallbau: welche Leistungen die öffentliche Hand wirklich vergibt",
        paragraphs: [
          "Öffentliche Auftraggeber schreiben nicht nach Branchen aus, sondern nach Gewerken. Wer nur nach dem Wort Metallbau sucht, übersieht deshalb einen großen Teil der passenden Bekanntmachungen. Die Leistungen stehen meist unter Schlosserarbeiten, Metallbauarbeiten, Stahlbauarbeiten oder unter Türen und Tore, bei Fassaden auch unter Pfosten-Riegel-Konstruktionen.",
          "Vergeben werden vor allem Geländer, Treppen und Podeste, Vordächer, Fluchttreppen, Zäune und Toranlagen, Stahlkonstruktionen für Hallen und Anbauten sowie Wartung und Reparatur an bestehenden Anlagen. Gerade die kleineren Lose an Schulen, Kitas, Bauhöfen und Verwaltungsgebäuden passen gut zu Betrieben mit wenigen Mitarbeitern.",
          "Achten Sie in der Bekanntmachung auf das Wort Fachlos. Größere Bauvorhaben werden oft in einzelne Gewerke aufgeteilt, und das Los für Schlosser- oder Metallbauarbeiten kann für sich allein angeboten werden. Unterscheiden Sie außerdem zwischen Bauleistung und Lieferauftrag: Wer Teile nur fertigt und liefert, fällt unter andere Regeln als ein Betrieb, der auch montiert.",
          "Für den Suchauftrag auf den Vergabeplattformen haben sich diese Begriffe bewährt:",
        ],
        bullets: [
          "Metallbauarbeiten",
          "Schlosserarbeiten",
          "Stahlbauarbeiten",
          "Geländer und Treppen",
          "Türen und Tore, Toranlagen",
          "Zaunanlagen",
        ],
      },
      {
        heading: "Bundestariftreuegesetz: was Bieter bei Bundesaufträgen seit Mai 2026 zusätzlich zusagen",
        paragraphs: [
          "Seit dem 1. Mai 2026 gilt das Bundestariftreuegesetz. Es betrifft Bau- und Dienstleistungsaufträge sowie Konzessionen des Bundes ab einem geschätzten Auftragswert von 50.000 Euro. Reine Lieferaufträge sind nicht erfasst. Aufträge von Ländern und Kommunen richten sich weiter nach dem jeweiligen Landesrecht, viele Länder haben eigene Tariftreueregeln.",
          "Wer einen solchen Bundesauftrag ausführt, sagt zu, seinen Beschäftigten mindestens die tariflichen Arbeitsbedingungen zu gewähren, die das Bundesarbeitsministerium für die Branche per Rechtsverordnung festlegt. Das betrifft etwa Entlohnung, Urlaub und Ruhezeiten. Die Einhaltung muss dokumentiert und auf Verlangen nachgewiesen werden, und die Pflicht reicht bis zu den Nachunternehmern.",
          "Für kleinere Metallbaubetriebe heißt das praktisch: Wer als Nachunternehmer eines größeren Stahlbauers an einem Bundesprojekt mitarbeitet, wird nach denselben Bedingungen gefragt. Halten Sie Lohnunterlagen und Arbeitszeitnachweise deshalb so geordnet, dass Sie sie kurzfristig vorlegen können. Wer das sauber zeigen kann, ist für den Hauptauftragnehmer der angenehmere Partner.",
          "Ob Ihre Website Einkäufern und Generalunternehmern die Fragen beantwortet, bevor sie anrufen, entscheidet oft darüber, ob Sie überhaupt angefragt werden.",
        ],
        link: { label: "Website für Schweißbetriebe und Metallbauer, die Aufträge bringt", href: "/webseite-fuer-schweisser" },
        quellen: [
          { label: "Bundesregierung: Bundestariftreuegesetz in Kraft", href: "https://www.bundesregierung.de/breg-de/aktuelles/bundestariftreuegesetz-2322044" },
          { label: "Bundesministerium für Arbeit und Soziales: Das Bundestariftreuegesetz tritt in Kraft", href: "https://www.bmas.de/DE/Service/Presse/Meldungen/2026/das-bundestariftreugesetz-tritt-in-kraft.html" },
        ],
      },
      {
        heading: "Aufträge in der Metallverarbeitung: was Einkäufer von Zulieferern wissen wollen",
        paragraphs: [
          "In der Metallverarbeitung, also bei Dreh- und Frästeilen, Blechbearbeitung, Baugruppen und Lohnfertigung, läuft die Vergabe noch stärker über Fakten als im klassischen Metallbau. Ein Einkäufer im Maschinen- oder Anlagenbau will vor der ersten Anfrage wissen, ob Ihr Betrieb sein Teil überhaupt fertigen kann.",
          "Er sucht dafür nach der Fertigungstechnik, nicht nach Firmennamen: Laserschneiden Edelstahl, Kantteile nach Zeichnung, Schweißbaugruppen in Kleinserie. Wer diese Begriffe auf seiner Website nicht verwendet, wird bei solchen Suchen nicht gefunden, auch wenn der Maschinenpark genau passt. Diese Angaben gehören deshalb auf die Seite:",
        ],
        bullets: [
          "Eine Maschinenliste mit Arbeitsbereichen, etwa maximale Blechstärke, Kantlänge, Drehdurchmesser oder Verfahrwege",
          "Die Werkstoffe, die regelmäßig verarbeitet werden",
          "Typische Losgrößen, vom Einzelteil bis zur Serie",
          "Nachweise und Zertifikate mit ihrem Geltungsbereich",
          "Einen Ansprechpartner mit direkter Nummer, der Zeichnungen annimmt",
        ],
      },
      {
        heading: "Zwei Zielgruppen, zwei völlig verschiedene Suchen",
        paragraphs: [
          "Ein Industriekunde sucht nach Schweißarbeiten, Lohnfertigung, Reparaturschweißen oder mobilem Schweißservice. Er hat oft Zeitdruck, weil eine Maschine steht, und achtet auf Verfahren, Materialien und Kapazität. Ein Privatkunde sucht nach Geländer, Tor, Vordach, Treppe oder Zaun und achtet auf Optik, Preisrahmen und Zuverlässigkeit.",
          "Beide über einen Kamm zu scheren, kostet Aufträge. Eine Website, die nur allgemein von Metallbau spricht, wird für keine dieser Suchen wirklich gefunden. Besser ist, beide Bereiche klar getrennt darzustellen, mit den Begriffen, die die jeweilige Zielgruppe selbst benutzt.",
        ],
        bullets: [
          "Industrie: Reparaturschweißen, Lohnfertigung, mobiler Schweißservice, Anlagenbau",
          "Privat: Geländer, Tore, Zäune, Treppen, Vordächer, Sonderanfertigungen",
          "Beide Bereiche mit eigenen Abschnitten statt in einem Sammeltext",
        ],
      },
      {
        heading: "Verfahren und Qualifikationen schaffen Vertrauen",
        paragraphs: [
          "Was in vielen Branchen nach Fachchinesisch klingt, ist beim Schweißen ein echtes Verkaufsargument. Wenn Sie angeben, welche Verfahren Sie beherrschen, also WIG, MIG oder MAG, und welche Werkstoffe Sie verarbeiten, also Stahl, Edelstahl oder Aluminium, dann erkennt ein Industriekunde sofort, ob Sie für ihn infrage kommen.",
          "Dasselbe gilt für Prüfungen und Zertifikate. Wer eine gültige Schweißerprüfung oder eine Zertifizierung nach den einschlägigen Normen hat, sollte das nennen. Für gewerbliche Auftraggeber ist das oft die Voraussetzung, um überhaupt anfragen zu dürfen, und viele Betriebe verschenken diesen Vorteil, weil er nirgends steht.",
        ],
      },
      {
        heading: "Projektfotos sind Ihr stärkstes Argument",
        paragraphs: [
          "Nichts überzeugt bei Metallarbeiten so schnell wie ein gutes Foto. Ein sauber gefertigtes Geländer, eine gelungene Reparatur, eine Sonderanfertigung, die es so nicht von der Stange gibt, all das sagt mehr über Ihre Arbeit aus als jeder Beschreibungstext.",
          "Wichtig ist, dass es echte Fotos aus der eigenen Werkstatt und von eigenen Projekten sind. Stockbilder erkennt jeder Fachkunde sofort, und sie kosten Glaubwürdigkeit. Ein Bild vorher und nachher wirkt bei Reparaturen besonders stark, weil es die Leistung sichtbar macht, die sonst unsichtbar bleibt.",
        ],
      },
      {
        heading: "Mobile Einsätze und Einzugsgebiet klar benennen",
        paragraphs: [
          "Viele Schweißbetriebe arbeiten nicht nur in der eigenen Werkstatt, sondern fahren zum Kunden, etwa für Reparaturen an Maschinen, Geländern oder Toren vor Ort. Das ist ein starker Vorteil gegenüber reinen Werkstattbetrieben, wird aber oft nicht erwähnt.",
          "Schreiben Sie deshalb konkret, dass Sie mobile Einsätze anbieten, und nennen Sie Ihr Einzugsgebiet mit den Orten, in die Sie tatsächlich fahren. Das hilft doppelt: Google ordnet Ihre Seite den passenden Regionen zu, und Anfragen von zu weit weg bleiben Ihnen erspart.",
          "Ein klar benanntes Einzugsgebiet hilft auch am Telefon. Wer weiß, wie weit er fährt und ab welchem Umfang sich ein Einsatz lohnt, kann Anfragen schnell sortieren. Wie das mit festen Regeln und einer einfachen Bewertung in Grün, Gelb und Rot funktioniert, zeigt unser Ratgeber zum Filtern von Anfragen.",
        ],
        link: { label: "Website für Schweißbetriebe und Metallbauer, die Aufträge bringt", href: "/webseite-fuer-schweisser" },
        links: [{ label: "Zu viele unpassende Anfragen? So filtern Handwerker die lohnenden Aufträge raus", href: "/ratgeber/handwerker-anfragen-filtern" }],
      },
    ],
    faqs: [
      {
        q: "Wie bekomme ich Aufträge für meinen Metallbaubetrieb?",
        a:
          "Über Stammkunden und Empfehlungen, über Einkäufer, die gezielt nach einem Verfahren oder Bauteil suchen, und über öffentliche Ausschreibungen. Selbst ausbauen lassen sich vor allem die letzten beiden: mit einer Website, die Verfahren, Werkstoffe, Kapazität und Nachweise konkret nennt, und mit einem Suchauftrag auf den Vergabeplattformen.",
      },
      {
        q: "Wie bekomme ich Aufträge im Stahlbau?",
        a:
          "Kleinere Stahlbaubetriebe kommen am leichtesten als Nachunternehmer größerer Stahlbauer oder Generalunternehmer an Projekte. Dazu kommen öffentliche Ausschreibungen, für die bei tragenden Bauteilen die Zertifizierung nach DIN EN 1090 in der passenden Ausführungsklasse Voraussetzung ist.",
      },
      {
        q: "Wo finde ich Aufträge für die Metallverarbeitung?",
        a:
          "Vor allem bei Maschinen- und Anlagenbauern, die Teile und Baugruppen zukaufen. Deren Einkäufer suchen online nach Fertigungstechnik und Werkstoff. Eine Website mit Maschinenliste, Arbeitsbereichen, Losgrößen und Nachweisen sorgt dafür, dass Sie bei diesen Suchen auftauchen. Zulieferportale können ergänzen, der Preisdruck ist dort aber hoch.",
      },
      {
        q: "Wo finde ich Ausschreibungen für Schweißarbeiten und Metallbau?",
        a: "Öffentliche Auftraggeber veröffentlichen auf Vergabeplattformen wie service.bund.de, der e-Vergabe des Bundes, dem Deutschen Vergabeportal und den Portalen der Länder. Industrieaufträge werden dagegen fast nie ausgeschrieben, sondern gezielt bei wenigen bekannten oder online gefundenen Betrieben angefragt.",
      },
      {
        q: "Unter welchen Begriffen finde ich Metallbau Ausschreibungen?",
        a: "Öffentliche Auftraggeber schreiben nach Gewerken aus. Suchen Sie deshalb nach Metallbauarbeiten, Schlosserarbeiten, Stahlbauarbeiten, Geländer, Treppen, Türen und Tore sowie Zaunanlagen, jeweils mit Ihrer Region. Bei größeren Bauvorhaben lohnt der Blick auf einzelne Fachlose, die sich für sich allein anbieten lassen.",
      },
      {
        q: "Was bedeutet das Bundestariftreuegesetz für Metallbaubetriebe?",
        a: "Seit dem 1. Mai 2026 sagen Bieter bei Bau- und Dienstleistungsaufträgen des Bundes ab 50.000 Euro zu, mindestens die vom Bundesarbeitsministerium festgelegten tariflichen Arbeitsbedingungen zu gewähren, und weisen das auf Verlangen nach. Die Pflicht gilt auch für Nachunternehmer. Reine Lieferaufträge sowie Aufträge von Ländern und Kommunen sind nicht erfasst, für sie gilt Landesrecht.",
      },
      {
        q: "Brauche ich eine Zertifizierung nach DIN EN 1090, um Aufträge zu bekommen?",
        a: "Für tragende Bauteile aus Stahl und Aluminium ja, weil sie ohne diese Zertifizierung nicht mit CE-Kennzeichnung in Verkehr gebracht werden dürfen. Für Reparaturen, nicht tragende Teile und viele Privataufträge ist sie nicht vorgeschrieben, wird von gewerblichen Kunden aber trotzdem häufig als Nachweis verlangt.",
      },
      {
        q: "Soll ich als Schweißer Industrie- und Privatkunden auf einer Website ansprechen?",
        a: "Ja, aber getrennt. Beide Gruppen suchen mit ganz unterschiedlichen Begriffen, der eine nach Reparaturschweißen oder Lohnfertigung, der andere nach Geländer oder Tor. Eigene Abschnitte für beide Bereiche werden von Google besser eingeordnet und sprechen jede Gruppe direkt an.",
      },
      {
        q: "Sind Angaben zu Schweißverfahren und Zertifikaten wirklich wichtig?",
        a: "Für gewerbliche Auftraggeber sehr. Angaben zu WIG, MIG oder MAG, zu verarbeiteten Werkstoffen wie Edelstahl oder Aluminium und zu vorhandenen Schweißerprüfungen entscheiden oft darüber, ob ein Betrieb überhaupt angefragt wird. Viele lassen diesen Vorteil ungenutzt liegen.",
      },
      {
        q: "Wie wichtig sind Fotos meiner Arbeiten?",
        a: "Sehr wichtig. Die Qualität einer Schweißnaht kann ein Kunde vorab nicht prüfen, also entscheidet er nach dem, was er sieht. Echte Fotos eigener Projekte, gern auch vorher und nachher bei Reparaturen, überzeugen deutlich stärker als jede Beschreibung. Stockbilder wirken dagegen unglaubwürdig.",
      },
    ],
    related: [
      { label: "Website für Schweißer", href: "/webseite-fuer-schweisser" },
      { label: "Lohnschweißen: Aufträge aus der Industrie", href: "/ratgeber/lohnschweissen-industrieauftraege" },
      { label: "Aufträge im Trockenbau und Innenausbau gewinnen", href: "/ratgeber/auftraege-trockenbau-innenausbau" },
      { label: "Kunden gewinnen als Handwerksbetrieb", href: "/ratgeber/kunden-gewinnen-handwerk" },
      { label: "Website für Handwerker", href: "/website-fuer-handwerker" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
    angebot: {
      titel: "Sie führen einen Metallbau- oder Schweißbetrieb?",
      text:
        "Dann entscheidet oft Ihre Website, ob ein Einkäufer Sie überhaupt auf seine Anfrageliste setzt. Wir prüfen kostenlos, ob Einkäufer Ihren Betrieb bei ihrer Suche finden und auf Ihrer Seite Verfahren, Werkstoffe, Nachweise und echte Projektfotos sehen. Sie bekommen eine ehrliche Einschätzung, ohne Verpflichtung.",
      punkte: [
        "Kostenlose und unverbindliche Prüfung Ihres Auftritts",
        "Abstimmung komplett per Telefon, WhatsApp und Videocall",
        "Rückmeldung innerhalb von 24 Stunden",
      ],
      pruefung: { label: "Website kostenlos prüfen lassen", href: "/analyse/auftraege-schweisser-metallbau" },
      telefon: true,
      cta: { label: "Oder gleich einen kostenlosen Entwurf anfordern", href: "/webseite-fuer-schweisser#anfrage" },
      referenz: { label: "Beispiel ansehen: Website für SOROKIN Schweißservice", href: "/referenzen/sorokin-schweissservice" },
    },
  },

  {
    slug: "lohnschweissen-industrieauftraege",
    category: "Branchen",
    title: "Lohnschweißen: wie Schweißbetriebe an Aufträge aus der Industrie kommen",
    metaTitle: "Lohnschweißen anbieten: so kommen Sie an Industrieaufträge",
    description:
      "Für Lohnschweißer und mobile Schweißbetriebe: wer Lohnschweißarbeiten vergibt, was Einkäufer prüfen und wie Ihre Website Schweißaufträge bringt.",
    datePublished: "2026-09-19",
    dateModified: "2026-12-12",
    readingTime: "8 Min.",
    intro: [
      "Lohnschweißen heißt: Der Kunde liefert Zeichnung und oft auch das Material, Sie liefern die Naht. Für kleine Schweißbetriebe und mobile Schweißer ist das der direkteste Weg in die Industrie, weil kein eigenes Produkt und kein Vertrieb nötig sind. Schwierig ist nur der Anfang, denn Schweißaufträge aus der Industrie werden selten öffentlich vergeben.",
      "Dieser Ratgeber zeigt, wer Schweißarbeiten überhaupt nach außen gibt, wie diese Betriebe ihre Lohnschweißer finden und was Sie vorbereitet haben sollten, bevor die erste Anfrage kommt.",
    ],
    sections: [
      {
        heading: "Wer Schweißarbeiten nach außen vergibt",
        paragraphs: [
          "Drei Gruppen vergeben regelmäßig Schweißarbeiten. Die erste sind Maschinen- und Anlagenbauer, die Gestelle, Rahmen und Schweißbaugruppen nicht selbst fertigen oder Auftragsspitzen abfedern müssen. Die zweite sind Stahl- und Metallbauer, die für einzelne Projekte Subunternehmer brauchen, in der Werkstatt oder auf der Baustelle. Die dritte sind Betriebe mit eigener Instandhaltung, bei denen eine Anlage steht und schnell jemand mit dem passenden Verfahren gebraucht wird.",
          "Jede dieser Gruppen sucht anders. Der Anlagenbauer sucht einen verlässlichen Partner für wiederkehrende Teile und achtet auf Nachweise und Termintreue. Der Stahlbauer sucht Kapazität für einen begrenzten Zeitraum. Die Instandhaltung sucht jemanden, der heute noch ans Telefon geht.",
        ],
        bullets: [
          "Maschinen- und Anlagenbau: Schweißbaugruppen, Gestelle, Auftragsspitzen",
          "Stahl- und Metallbau: Subunternehmer für Werkstatt und Montage",
          "Instandhaltung: Reparaturschweißen, oft unter Zeitdruck und vor Ort",
        ],
        links: [
          { label: "Sie suchen selbst einen Lohnschweißer? Ein Beispiel aus unserer Arbeit: der mobile Schweißservice SOROKIN im Sauerland", href: "/referenzen/sorokin-schweissservice" },
        ],
        hinweis: {
          text: "Sie bieten selbst Lohnschweißen an? Dann entscheidet oft Ihre Website, ob ein Einkäufer Sie bei seiner Suche überhaupt findet. Wie eine Seite aussieht, die genau dafür gebaut ist, zeigen wir Ihnen an einem Beispiel.",
          cta: { label: "Website für Lohnschweißer ansehen", href: "/webseite-fuer-schweisser" },
        },
      },
      {
        heading: "Lohnschweißen, Lohnschweißarbeiten, Schweißen im Lohn: was genau gemeint ist",
        paragraphs: [
          "Die Begriffe werden oft durcheinander verwendet, meinen aber dasselbe Geschäftsmodell: Ein Betrieb schweißt im Auftrag eines anderen Unternehmens, nach dessen Vorgaben. Lohnschweißarbeiten sind die einzelnen Aufträge, Lohnschweißer ist der Betrieb oder die Person, die sie ausführt. Verwandt ist die Lohnfertigung, bei der zusätzlich zugeschnitten, gekantet oder montiert wird.",
          "Abzugrenzen ist das von der Arbeitnehmerüberlassung. Beim Lohnschweißen schulden Sie ein Ergebnis, also die fertige Naht oder Baugruppe, und arbeiten mit eigenem Gerät in eigener Verantwortung. Werden Sie dagegen in den Betrieb des Kunden eingegliedert und arbeiten nach dessen Weisung, kann das rechtlich als Überlassung gelten, mit ganz anderen Pflichten.",
        ],
      },
      {
        heading: "Wie diese Betriebe ihre Lohnschweißer finden",
        paragraphs: [
          "Der häufigste Weg ist die Empfehlung unter Kollegen, der zweithäufigste die Suche im Netz. Gesucht wird selten nach dem Wort Schweißer allein, sondern nach der konkreten Aufgabe: Lohnschweißen Edelstahl, WIG-Schweißen Aluminium, Reparaturschweißen Gusseisen, mobiler Schweißservice mit dem Namen der Region. Wer diese Begriffe auf seiner Seite nicht verwendet, taucht bei diesen Suchen nicht auf, egal wie gut die Arbeit ist.",
          "Daneben gibt es Zulieferportale und Auftragsbörsen für die Metallbearbeitung. Sie können für den Einstieg sinnvoll sein, haben aber zwei Nachteile: Sie konkurrieren dort fast nur über den Preis, und der Kontakt gehört der Plattform. Eine Anfrage, die über die eigene Seite kommt, ist dagegen von Anfang an ein direkter Kundenkontakt.",
        ],
        link: { label: "Wie die Auftragsvergabe im Metallbau insgesamt abläuft", href: "/ratgeber/auftraege-schweisser-metallbau" },
      },
      {
        heading: "Schweißaufträge finden: wo Sie konkret ansetzen",
        paragraphs: [
          "Wer Schweißaufträge sucht, wartet am besten nicht darauf, dass sie auf einem Portal auftauchen. Die meisten Aufträge entstehen, weil ein Betrieb im richtigen Moment bekannt oder auffindbar ist. Diese Stellen bringen erfahrungsgemäß am meisten:",
        ],
        bullets: [
          "Einkauf und Instandhaltung von Industriebetrieben im Umkreis direkt anschreiben, mit Verfahren, Werkstoffen und Reaktionszeit auf einer Seite",
          "Stahl- und Metallbauer der Region fragen, ob sie für Auftragsspitzen Kapazität brauchen",
          "Regionale Treffen von Fachverbänden wie den DVS-Bezirksverbänden für Kontakte zu Betrieben nutzen, die Schweißarbeiten vergeben",
          "Auf Vergabeplattformen einen Suchauftrag für Schweiß- und Metallbauarbeiten anlegen",
          "Zulieferportale als Ergänzung nutzen, nicht als einzigen Kanal",
          "Die eigene Website so aufbauen, dass sie bei Suchen nach Verfahren, Werkstoff und Region erscheint",
        ],
        link: { label: "Website für Schweißbetriebe, die bei diesen Suchen erscheint", href: "/webseite-fuer-schweisser" },
      },
      {
        heading: "Was ein Einkäufer vor der ersten Anfrage prüft",
        paragraphs: [
          "Bevor ein Industriekunde eine Zeichnung schickt, will er in wenigen Minuten wissen, ob Sie infrage kommen. Er sucht nach Verfahren und Werkstoffen, nach den maximalen Abmessungen und Gewichten, die Sie handhaben können, nach gültigen Schweißerprüfungen und, wenn es um tragende Bauteile geht, nach der Zertifizierung nach DIN EN 1090.",
          "Fehlt eine dieser Angaben, ruft er nicht an, um nachzufragen. Er nimmt den nächsten Betrieb auf der Liste. Deshalb gehören diese Angaben gesammelt an eine Stelle, am besten als kurze Übersicht mit den Nachweisen zum Herunterladen.",
        ],
        bullets: [
          "Verfahren: WIG, MIG, MAG, E-Hand, mit den jeweiligen Werkstoffen",
          "Kapazität: Werkstattgröße, Krane, größte Bauteilabmessung",
          "Nachweise: Schweißerprüfungen, DIN EN 1090, DIN EN ISO 3834, soweit vorhanden",
          "Einsatzgebiet: Werkstatt, mobil beim Kunden oder beides, mit Region",
        ],
        hinweis: {
          text: "Steht das alles auf Ihrer Website? Wir prüfen kostenlos, ob ein Einkäufer Ihren Betrieb bei seiner Suche findet und dort alles sieht, was er vor einer Anfrage prüft.",
          cta: { label: "Website kostenlos prüfen lassen", href: "/analyse/lohnschweissen-industrieauftraege" },
        },
      },
      {
        heading: "Das Angebot: schnell schlägt perfekt",
        paragraphs: [
          "Bei Lohnarbeiten gewinnt häufig der Betrieb, der zuerst ein nachvollziehbares Angebot schickt. Nachvollziehbar heißt: klare Abgrenzung, was enthalten ist und was nicht, etwa Materialbeistellung, Nahtvorbereitung, Prüfungen und Transport. Ein Stundensatz für Arbeiten beim Kunden und ein Stückpreis für Werkstattteile gehören getrennt ausgewiesen.",
          "Wenn Sie beim Kunden im Betrieb arbeiten, sollte vertraglich eindeutig sein, dass Sie ein eigenes Werk schulden und nicht als überlassene Arbeitskraft eingesetzt werden. Das ist eine rechtliche Frage, die Sie einmal mit Ihrem Steuerberater oder Anwalt klären sollten, bevor der erste größere Einsatz ansteht.",
          "Schnell beginnt beim ersten Anruf. Ein Einkäufer, der niemanden erreicht, fragt den nächsten Lohnschweißer. Ein KI Telefonassistent nimmt an, wenn Sie am Werkstück stehen, fragt nach Werkstoff, Stückzahl und Termin und schickt Ihnen die Anfrage sofort mit einer Bewertung.",
        ],
        links: [{ label: "KI Telefonassistent für Handwerksbetriebe", href: "/ki-telefonassistent-handwerker" }],
      },
      {
        heading: "Vom Probeauftrag zum festen Lieferanten",
        paragraphs: [
          "Der erste Auftrag ist fast immer klein. Er ist der eigentliche Test: Stimmt die Qualität, kommt die Ware zum zugesagten Termin, ist jemand erreichbar, wenn etwas unklar ist. Wer diesen Test besteht, wird als Lieferant angelegt und bekommt die nächsten Anfragen automatisch.",
          "Fotos solcher Aufträge, mit Einverständnis des Kunden und ohne vertrauliche Details, sind danach Ihr stärkstes Verkaufsargument. Ein Einkäufer erkennt an einer sauber fotografierten Naht mehr als an jedem Werbetext.",
        ],
        link: { label: "Website für Schweißer und Metallbauer, die solche Anfragen bringt", href: "/webseite-fuer-schweisser" },
      },
    ],
    faqs: [
      {
        q: "Was ist Lohnschweißen?",
        a: "Beim Lohnschweißen führt ein Schweißbetrieb Schweißarbeiten im Auftrag eines anderen Unternehmens aus, nach dessen Zeichnung und häufig mit beigestelltem Material. Abgerechnet wird je Stück oder nach Aufwand. Typische Auftraggeber sind Maschinenbauer, Stahlbauer und Betriebe mit eigener Instandhaltung.",
      },
      {
        q: "Wie komme ich als Lohnschweißer an Aufträge?",
        a: "Über drei Wege: Empfehlungen aus bestehenden Kontakten, direkte Ansprache von Maschinenbauern und Stahlbauern in der Region und eine Website, die Verfahren, Werkstoffe, Kapazität und Nachweise so konkret nennt, dass Einkäufer sie bei ihrer Suche finden. Portale können ergänzen, ersetzen den direkten Kundenkontakt aber nicht.",
      },
      {
        q: "Brauche ich als Lohnschweißer eine Zertifizierung?",
        a: "Gültige Schweißerprüfungen nach DIN EN ISO 9606 werden praktisch immer erwartet. Für tragende Bauteile aus Stahl und Aluminium ist zusätzlich die Zertifizierung nach DIN EN 1090 nötig. Für Reparaturen und nicht tragende Teile ist sie nicht vorgeschrieben, erleichtert aber den Zugang zu größeren Kunden.",
      },
      {
        q: "Lohnen sich Auftragsbörsen für Schweißarbeiten?",
        a: "Für den Einstieg können sie erste Kontakte bringen. Auf Dauer ist der Preisdruck dort hoch, und der Kundenkontakt liegt bei der Plattform. Sinnvoll ist, Portale als Ergänzung zu nutzen und parallel die eigene Auffindbarkeit aufzubauen.",
      },
      {
        q: "Wie finde ich Schweißaufträge?",
        a:
          "Am zuverlässigsten über direkte Ansprache von Einkauf und Instandhaltung in Industriebetrieben, über Stahl- und Metallbauer mit Auftragsspitzen und über eine Website, die Verfahren, Werkstoffe und Einsatzgebiet so nennt, wie Einkäufer danach suchen. Portale und Vergabeplattformen ergänzen das.",
      },
      {
        q: "Was sind Lohnschweißarbeiten?",
        a:
          "Lohnschweißarbeiten sind Schweißaufträge, die ein Betrieb für ein anderes Unternehmen nach dessen Zeichnung und Vorgaben ausführt, oft mit beigestelltem Material. Abgerechnet wird je Stück oder nach Aufwand.",
      },
    ],
    related: [
      { label: "Website für Schweißer", href: "/webseite-fuer-schweisser" },
      { label: "Auftragsvergabe im Metallbau", href: "/ratgeber/auftraege-schweisser-metallbau" },
      { label: "Kunden gewinnen als Handwerksbetrieb", href: "/ratgeber/kunden-gewinnen-handwerk" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
    angebot: {
      titel: "Sie suchen Lohnschweißaufträge für Ihren Betrieb?",
      text:
        "Dann muss ein Einkäufer, der nach Ihrem Verfahren und Ihrer Region sucht, auf Ihre Seite stoßen und dort in wenigen Minuten alles finden, was er prüft. Wir schauen uns kostenlos an, ob das bei Ihnen schon so ist, und sagen Ihnen ehrlich, was fehlt.",
      punkte: [
        "Kostenlose und unverbindliche Prüfung Ihres Auftritts",
        "Abstimmung komplett per Telefon, WhatsApp und Videocall",
        "Rückmeldung innerhalb von 24 Stunden",
      ],
      pruefung: { label: "Website kostenlos prüfen lassen", href: "/analyse/lohnschweissen-industrieauftraege" },
      telefon: true,
      cta: { label: "Oder gleich einen kostenlosen Entwurf anfordern", href: "/webseite-fuer-schweisser#anfrage" },
      referenz: { label: "Beispiel ansehen: Website für SOROKIN Schweißservice", href: "/referenzen/sorokin-schweissservice" },
    },
  },

  {
    slug: "auftraege-trockenbau-innenausbau",
    category: "Branchen",
    title: "Aufträge im Trockenbau und Innenausbau gewinnen",
    metaTitle: "Aufträge im Trockenbau gewinnen: so läuft die Vergabe",
    description:
      "Wie Aufträge im Trockenbau und Innenausbau vergeben werden: Nachunternehmer, Nachweise, Nachträge, Privatkunden und was online darüber entscheidet.",
    datePublished: "2026-09-24",
    dateModified: "2026-11-11",
    readingTime: "11 Min.",
    intro: [
      "Im Trockenbau und Innenausbau entscheidet selten der schönste Prospekt über den Auftrag. Es entscheidet, ob ein Bauleiter Sie kennt oder findet, wenn er kurzfristig jemanden für Wände, Decken oder Spachtelarbeiten braucht. Und es entscheidet, ob Sie ihm in wenigen Minuten belegen können, dass Sie sauber arbeiten und Ihre Nachweise beisammen haben.",
      "Dieser Leitfaden beschreibt den Weg, den ein Auftrag im Innenausbau wirklich nimmt: von der Anfrage des Generalunternehmers über die Nachweise bis zum privaten Bauherrn, der sein Dachgeschoss ausbauen lassen will. Und er zeigt, an welchen Stellen ein Betrieb online abgehängt wird, ohne es zu merken.",
    ],
    sections: [
      {
        heading: "Wie ein Auftrag im Innenausbau tatsächlich vergeben wird",
        paragraphs: [
          "Am Anfang steht fast immer eine Kette: Der Bauherr beauftragt einen Generalunternehmer oder ein Bauunternehmen, und dieses vergibt die einzelnen Gewerke weiter. Trockenbau, Bodenbelag und Malerarbeiten gehen dabei an Nachunternehmer. Wer in dieser Kette einmal drin ist, bekommt Folgeaufträge oft ohne neuen Wettbewerb. Wer draußen ist, kommt schwer hinein, weil die Vergabe selten öffentlich stattfindet.",
          "Der zweite, viel unterschätzte Weg ist die kurzfristige Lücke. Ein Nachunternehmer fällt aus, eine Kolonne ist krank, ein Termin wackelt. Dann sucht ein Bauleiter unter Zeitdruck, und zwar genauso, wie alle anderen auch suchen: am Telefon über Google. In diesem Moment gewinnt der Betrieb, der auffindbar ist, sein Gebiet nennt und sofort erkennen lässt, welche Arbeiten er ausführt.",
          "Der dritte Weg ist der private Bauherr. Er hat keinen Generalunternehmer, sondern eine Idee vom fertigen Dachgeschoss. Er sucht, vergleicht, schaut sich Bilder an und fragt am Ende zwei oder drei Betriebe an. Hier zählt nicht die Vergabepraxis, sondern Vertrauen.",
        ],
      },
      {
        heading: "Wie kleine Bauunternehmen an Aufträge kommen",
        paragraphs: [
          "Für einen kleinen Trockenbau- oder Innenausbaubetrieb gibt es im Kern drei Kanäle: als Nachunternehmer bei Generalunternehmern und Bauträgern, direkt bei privaten Bauherren und über öffentliche Ausschreibungen. Die meisten kleinen Betriebe leben vom ersten Kanal und merken erst in einer Flaute, wie abhängig sie davon sind.",
          "Der zweite Kanal ist der, den Sie am stärksten selbst steuern können. Private Bauherren suchen online nach der konkreten Arbeit und ihrem Ort, und sie vergleichen Fotos, Bewertungen und Erreichbarkeit. Ein Betrieb, der dort sichtbar ist, gleicht schwache Monate im Nachunternehmergeschäft aus.",
        ],
      },
      {
        heading: "Was ein Generalunternehmer sehen will, bevor er Sie anfragt",
        paragraphs: [
          "Ein Bauleiter hat wenig Zeit und ein hohes Risiko. Fällt sein Nachunternehmer aus oder arbeitet schlecht, hat er den Ärger. Deshalb prüft er vorab, ob Sie ins Raster passen. Diese Punkte sollten deshalb ohne Nachfragen sichtbar sein:",
        ],
        bullets: [
          "Welche Gewerke Sie wirklich ausführen, einzeln benannt statt als Aufzählung",
          "Ihr Einsatzgebiet und wie weit Sie fahren",
          "Wie viele Leute Sie stellen können und ob Sie mit Kolonnen arbeiten",
          "Referenzen, am besten mit Bildern vom fertigen Ergebnis",
          "Nachweise und Versicherung, damit die Zusammenarbeit nicht am Papierkram hängt",
        ],
        link: { label: "Website für Trockenbau und Innenausbau, die Anfragen bringt", href: "/webseite-fuer-trockenbau" },
      },
      {
        heading: "Die Nachweise, nach denen im Bau gefragt wird",
        paragraphs: [
          "Bei Bauleistungen hält der Auftraggeber grundsätzlich fünfzehn Prozent der Rechnungssumme ein und führt sie als Bauabzugsteuer ans Finanzamt ab. Das entfällt, wenn Sie eine gültige Freistellungsbescheinigung nach Paragraf 48b Einkommensteuergesetz vorlegen. Viele Auftraggeber fragen sie deshalb schon vor der Beauftragung ab. Wer sie sofort schicken kann, wirkt eingespielt.",
          "Dazu kommen je nach Auftraggeber und Betrieb weitere Unterlagen: Unbedenklichkeitsbescheinigungen von Krankenkasse, Berufsgenossenschaft und Sozialkasse der Bauwirtschaft, eine Betriebshaftpflicht mit ausreichender Deckung und bei größeren Bauvorhaben eine Nachunternehmererklärung. Das ist kein Hexenwerk, aber es entscheidet oft darüber, wer beim zweiten Anruf noch dabei ist.",
          "Legen Sie diese Unterlagen griffbereit ab, digital und aktuell. Nichts bremst eine Vergabe so zuverlässig wie ein fehlendes Papier, das erst besorgt werden muss.",
        ],
      },
      {
        heading: "Öffentliche Ausschreibungen für Trockenbau: lohnt sich der Aufwand?",
        paragraphs: [
          "Öffentliche Auftraggeber schreiben Innenausbauleistungen über Vergabeplattformen aus, in der Regel nach der Vergabe- und Vertragsordnung für Bauleistungen. Die Leistung steht dann in einem Leistungsverzeichnis, Sie bepreisen Position für Position und reichen das Angebot fristgerecht digital ein.",
          "Für kleine Betriebe ist das zweischneidig. Der Aufwand je Angebot ist hoch, die Eignungsnachweise sind formal, und der Preis wiegt schwer. Dafür sind die Auftraggeber zahlungssicher und die Bauvolumen planbar. Sinnvoll ist es meist erst, wenn Sie eine Person haben, die Angebote sauber kalkulieren und Fristen einhalten kann. Bis dahin bringen Generalunternehmer und Privatkunden pro Stunde Aufwand deutlich mehr.",
        ],
      },
      {
        heading: "Nachträge im Innenausbau vermeiden und sauber durchsetzen",
        paragraphs: [
          "Nachträge entstehen, wenn sich die Leistung gegenüber dem Vertrag ändert oder etwas dazukommt: eine zusätzliche Vorsatzschale, eine höhere Oberflächengüte, Wände, die anders stehen als im Plan. Ob und wie sie bezahlt werden, entscheidet sich meist schon vor dem ersten Arbeitstag.",
          "Ist die VOB/B vereinbart, regelt deren Paragraf 2 die Vergütung geänderter und zusätzlicher Leistungen. Bei zusätzlichen Leistungen muss der Anspruch grundsätzlich angekündigt werden, bevor mit der Ausführung begonnen wird. Wer erst nach der Ausführung abrechnet, hat oft schlechte Karten. Für den Einzelfall gehört die Frage zu einem Anwalt für Baurecht.",
        ],
        bullets: [
          "Leistungsverzeichnis vor dem Angebot gegen die Pläne prüfen und Unklarheiten als Bieterfrage klären",
          "Annahmen, die dem Preis zugrunde liegen, im Angebot ausdrücklich nennen",
          "Jede Änderung vor Ort mit Datum, Foto und Anweisung des Bauleiters festhalten",
          "Zusätzliche Leistungen schriftlich ankündigen, bevor sie ausgeführt werden",
        ],
      },
      {
        heading: "Zwei Zielgruppen, zwei völlig verschiedene Suchen",
        paragraphs: [
          "Ein Bauleiter sucht anders als ein Hausbesitzer. Der eine tippt Begriffe wie Trockenbau Nachunternehmer oder Trockenbaufirma mit dem Ort ein, der andere sucht nach Dachgeschoss ausbauen lassen oder Trockenbauer in der Nähe. Beide sollen fündig werden, aber sie brauchen unterschiedliche Antworten auf der Seite.",
          "Der Fehler, den fast jeder Betrieb macht: Er schreibt für beide denselben Text. Dann steht dort eine Mischung, die den Bauleiter nicht überzeugt und den Privatkunden nicht abholt. Besser ist ein eigener Abschnitt je Zielgruppe, jeweils mit der Sprache, die dort üblich ist.",
        ],
      },
      {
        heading: "Aufträge für den Dachausbau und andere Privataufträge gewinnen",
        paragraphs: [
          "Der Dachgeschossausbau ist für viele Trockenbauer der lohnendste Privatauftrag: überschaubare Baustelle, hoher Anteil eigener Leistung und ein Bauherr, der selbst entscheidet. Gesucht wird er so, wie Bauherren denken, also nach Dachgeschoss ausbauen oder Dachausbau mit dem Namen des Ortes.",
          "Was diese Bauherren vor der Anfrage wissen wollen, ist immer ähnlich: wie der Ablauf aussieht, welche Gewerke Sie selbst übernehmen und welche Sie koordinieren, ob für das Vorhaben eine Genehmigung nötig ist, was das jeweilige Landesbaurecht regelt, und wie fertige Ausbauten bei Ihnen aussehen. Eine eigene Seite zum Dachausbau mit Fotos vorher und nachher beantwortet genau das, und sie wird für diese Suchen gefunden, eine Sammelseite mit allen Leistungen nicht.",
          "Privatkunden rufen meist an, und zwar dann, wenn Sie auf der Baustelle stehen. Ein KI Telefonassistent nimmt diese Anrufe an, fragt nach Raum, Umfang und Zeitrahmen und zeigt Ihnen, ob der Dachausbau oder nur eine kleine Ausbesserung wartet.",
        ],
        link: { label: "Website für Trockenbau und Innenausbau, die Privataufträge bringt", href: "/webseite-fuer-trockenbau" },
        links: [{ label: "KI Telefonassistent für Handwerker", href: "/ki-telefonassistent-handwerker" }],
      },
      {
        heading: "Projektfotos sind im Innenausbau das stärkste Argument",
        paragraphs: [
          "Kaum ein Gewerk lässt sich so gut zeigen wie Innenausbau. Eine fertige Akustikdecke, eine saubere Kante, ein Dachgeschoss vor und nach dem Ausbau: solche Bilder beantworten in zwei Sekunden die Frage, die jeder Interessent hat, nämlich ob Sie ordentlich arbeiten.",
          "Es braucht dafür keinen Fotografen. Ein aktuelles Handy reicht, wenn Sie auf drei Dinge achten: aufgeräumte Fläche, Tageslicht, immer derselbe Standpunkt für Vorher und Nachher. Fragen Sie den Kunden vorher kurz, ob Sie die Bilder zeigen dürfen, dann gibt es später keine Diskussion.",
        ],
        link: { label: "Wie ein Frankfurter Innenausbaubetrieb seine Gewerke sortiert hat", href: "/referenzen/sz-innenausbau" },
      },
      {
        heading: "Oberflächengüte, Brandschutz, Schallschutz: die Sprache der Planer",
        paragraphs: [
          "Wer mit Architekten und Planungsbüros zu tun hat, wird an Begriffen gemessen. Die Oberflächengüten Q1 bis Q4 gehören dazu: Sie beschreiben, wie weit eine gespachtelte Fläche fertiggestellt ist, von der reinen Grundverspachtelung bis zur Fläche für Glanz- und Streiflichtbeanspruchung. Wer im Angebot und auf der Website die Güte benennt, die er ausführt, vermeidet Streit auf der Baustelle und wirkt fachlich sicher.",
          "Dasselbe gilt für Brandschutz und Schallschutz. Geprüfte Wand- und Deckenaufbauten, sauber dokumentiert, sind bei Gewerbeobjekten oft der Punkt, an dem sich zwei Angebote unterscheiden. Diese Kompetenz gehört auf die Website, nicht nur ins Angebot.",
        ],
      },
      {
        heading: "Wie Sie unabhängiger von einem einzigen Auftraggeber werden",
        paragraphs: [
          "Viele Innenausbaubetriebe hängen an ein oder zwei Generalunternehmern. Das ist bequem, solange es läuft, und gefährlich, sobald einer wegbricht oder den Preis drückt. Der Ausweg ist keine Werbekampagne, sondern eine Mischung: feste Auftraggeber am Bau, dazu eine eigene Sichtbarkeit, über die Privatkunden und neue Bauunternehmen von allein anfragen.",
          "Diese Sichtbarkeit entsteht nicht über Nacht. Sie entsteht dadurch, dass Ihre Leistungen einzeln auffindbar sind, Ihr Gebiet klar benannt ist und Ihre Projekte sichtbar sind. Es ist die Grundlage, auf der lokale Suchmaschinenoptimierung überhaupt erst wirken kann.",
        ],
        link: { label: "Was zu unserer lokalen Suchmaschinenoptimierung gehört", href: "/suchmaschinenoptimierung" },
      },
    ],
    faqs: [
      {
        q: "Wie komme ich als Trockenbauer an Aufträge von Generalunternehmern?",
        a: "Über zwei Wege. Erstens direkt: Bauunternehmen und Generalunternehmer in Ihrem Gebiet kennen, ansprechen und als Nachunternehmer gelistet werden. Zweitens über die Suche, denn bei kurzfristigen Ausfällen sucht ein Bauleiter online nach einem Betrieb, der die Leistung sofort übernehmen kann. Dafür müssen Ihre Gewerke, Ihr Gebiet und Ihre Erreichbarkeit im Netz eindeutig zu finden sein.",
      },
      {
        q: "Brauche ich für Bauleistungen eine Freistellungsbescheinigung?",
        a: "Ohne gültige Freistellungsbescheinigung nach Paragraf 48b Einkommensteuergesetz muss Ihr Auftraggeber fünfzehn Prozent der Rechnungssumme einbehalten und ans Finanzamt abführen. Die Bescheinigung beantragen Sie beim Finanzamt. Viele Auftraggeber fragen sie bereits vor der Beauftragung ab, deshalb sollten Sie sie jederzeit griffbereit haben.",
      },
      {
        q: "Wo finde ich Ausschreibungen für Trockenbau und Innenausbau?",
        a: "Öffentliche Auftraggeber veröffentlichen Bauleistungen auf Vergabeplattformen, private Auftraggeber vergeben dagegen meist direkt über Generalunternehmer. Rechnen Sie bei öffentlichen Ausschreibungen mit formalen Eignungsnachweisen und mit Preiswettbewerb. Für kleinere Betriebe bringt der direkte Weg über Bauunternehmen und Privatkunden pro Stunde Aufwand in der Regel mehr.",
      },
      {
        q: "Lohnt sich eine eigene Website, wenn ich nur als Subunternehmer arbeite?",
        a: "Gerade dann. Als Subunternehmer hängen Sie an wenigen Auftraggebern, und genau das ist das Risiko. Eine eigene Seite macht Sie für andere Bauunternehmen auffindbar und öffnet zusätzlich das Privatkundengeschäft, etwa beim Dachgeschossausbau. Sie verhandeln anders, wenn Sie nicht auf einen einzigen Auftraggeber angewiesen sind.",
      },
      {
        q: "Wie wichtig sind Fotos meiner fertigen Arbeiten?",
        a: "Im Innenausbau sind sie das stärkste Argument, weil das Ergebnis sichtbar ist. Vorher-nachher-Bilder aus demselben Blickwinkel, eine fertige Decke, ein Detail einer sauberen Kante. Ein aktuelles Handy reicht dafür völlig. Wichtig ist nur, den Kunden vorher zu fragen, ob Sie die Bilder verwenden dürfen.",
      },
      {
        q: "Wie vermeide ich Streit um Nachträge im Innenausbau?",
        a:
          "Indem Sie das Leistungsverzeichnis vor dem Angebot gegen die Pläne prüfen, Annahmen im Angebot nennen, jede Änderung mit Datum und Foto dokumentieren und zusätzliche Leistungen schriftlich ankündigen, bevor Sie sie ausführen. Bei vereinbarter VOB/B regelt deren Paragraf 2 die Vergütung, im Einzelfall hilft ein Anwalt für Baurecht.",
      },
      {
        q: "Wie bekomme ich Aufträge für den Dachausbau?",
        a:
          "Über eine eigene Seite zum Dachausbau, die den Ablauf erklärt, sagt, welche Gewerke Sie übernehmen, und fertige Ausbauten mit Fotos zeigt. Bauherren suchen nach Dachgeschoss ausbauen mit ihrem Ort und vergleichen genau diese Angaben, bevor sie anfragen.",
      },
      {
        q: "Wie kommen kleine Bauunternehmen an Aufträge?",
        a:
          "Über drei Kanäle: als Nachunternehmer bei Generalunternehmern, direkt bei privaten Bauherren und über öffentliche Ausschreibungen. Den direkten Weg zum Bauherrn steuern Sie am stärksten selbst, über eine Website und ein Google-Profil mit Fotos und Bewertungen.",
      },
    ],
    related: [
      { label: "Website für Trockenbau und Innenausbau", href: "/webseite-fuer-trockenbau" },
      { label: "Fallstudie: SZ Innenausbau aus Frankfurt", href: "/referenzen/sz-innenausbau" },
      { label: "Kunden gewinnen als Handwerksbetrieb", href: "/ratgeber/kunden-gewinnen-handwerk" },
      { label: "Auftragsvergabe im Metallbau verstehen", href: "/ratgeber/auftraege-schweisser-metallbau" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
    angebot: {
      titel: "Sie führen einen Trockenbau- oder Innenausbaubetrieb?",
      text:
        "Dann sollte ein Bauleiter, der kurzfristig einen Nachunternehmer sucht, auf Ihrer Website in wenigen Sekunden sehen, welche Arbeiten Sie ausführen, in welchem Gebiet und mit welchen Nachweisen. Genau so bauen wir Websites für Trockenbau und Innenausbau. Den ersten Entwurf sehen Sie vorab und kostenlos.",
      punkte: [
        "Kostenloser Entwurf vorab, Entscheidung erst danach",
        "Abstimmung komplett per Telefon, WhatsApp und Videocall",
        "Rückmeldung innerhalb von 24 Stunden",
      ],
      cta: { label: "Kostenlosen Entwurf anfordern", href: "/webseite-fuer-trockenbau#anfrage" },
      referenz: { label: "Beispiel ansehen: Website für SZ Innenausbau", href: "/referenzen/sz-innenausbau" },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  // GRUNDLAGEN & VERGLEICHE
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "ki-suche-google-2026",
    category: "Grundlagen",
    title: "KI-Suche und Google 2026: So wird Ihr Betrieb jetzt gefunden",
    metaTitle: "KI-Suche & Google 2026: so werden Sie gefunden | Ratgeber",
    description:
      "Wie kleine Betriebe 2026 über Google UND KI wie ChatGPT und Perplexity gefunden werden: Was sich in der Suche ändert und was Sie konkret tun müssen.",
    datePublished: "2026-08-02",
    dateModified: "2026-08-25",
    readingTime: "7 Min.",
    intro: [
      "Die Art, wie Menschen online nach Anbietern suchen, verändert sich gerade so stark wie seit Jahren nicht. Neben der klassischen Google-Liste geben immer mehr Menschen ihre Frage direkt in ChatGPT, Perplexity oder die KI-Übersicht von Google ein und bekommen eine fertige Antwort, oft mit einer konkreten Empfehlung.",
      "Für kleine Betriebe ist das Chance und Risiko zugleich: Wer von diesen KI-Systemen als Quelle genannt wird, gewinnt Kunden, die die Konkurrenz nie zu Gesicht bekommt. Wer unsichtbar bleibt, verliert sie genauso lautlos. Dieser Artikel zeigt, worauf es 2026 ankommt.",
    ],
    sections: [
      {
        heading: "Was sich in der Suche gerade ändert",
        paragraphs: [
          "Früher tippte man einen Suchbegriff bei Google ein und wählte aus einer Liste von Links. Heute beantworten KI-Systeme die Frage oft direkt: Die KI-Übersicht steht ganz oben in den Google-Ergebnissen, und Werkzeuge wie ChatGPT oder Perplexity nennen auf Wunsch gleich einen passenden Anbieter samt Begründung.",
          "Das heißt nicht, dass klassisches Google verschwindet. Aber es kommt eine zweite Ebene dazu: Es reicht nicht mehr nur, in der Linkliste zu erscheinen. Sie müssen auch die Quelle sein, aus der die KI ihre Antwort zieht.",
        ],
      },
      {
        heading: "Was das für kleine Betriebe bedeutet",
        paragraphs: [
          "Wenn jemand die KI fragt Welche Werbeagentur im Rhein-Main-Gebiet macht Websites für Handwerker, dann empfiehlt die KI die Betriebe, die sie versteht und für vertrauenswürdig hält. Diese Empfehlung ersetzt für viele Menschen die eigene Recherche.",
          "Der entscheidende Punkt: KI-Systeme können nur empfehlen, was sie sauber lesen und einordnen können. Ein veralteter oder technisch unklarer Auftritt taucht in diesen Antworten schlicht nicht auf, egal wie gut die eigentliche Arbeit ist.",
        ],
      },
      {
        heading: "Wie Sie bei Google UND KI gefunden werden",
        paragraphs: [
          "Die gute Nachricht: Die Grundlagen für gutes Google-Ranking und für KI-Sichtbarkeit überschneiden sich stark. Wer sauber aufgestellt ist, gewinnt auf beiden Ebenen.",
        ],
        bullets: [
          "Klare, verständliche Inhalte, die echte Fragen direkt beantworten",
          "Strukturierte Daten, damit Maschinen Leistungen und Standort sicher erkennen",
          "Ein vollständiges, gepflegtes Google-Unternehmensprofil",
          "Viele aktuelle Bewertungen als Vertrauenssignal",
          "Einheitliche Kontaktdaten über Website, Google und Verzeichnisse",
          "Eine schnelle, auf dem Handy einwandfreie Website",
        ],
        link: { label: "Warum wird meine Website bei Google nicht gefunden? Neun Gründe zum Selbstprüfen", href: "/ratgeber/website-nicht-bei-google-gefunden" },
      },
      {
        heading: "Inhalte, die von KI zitiert werden",
        paragraphs: [
          "KI-Systeme lieben Inhalte, die eine konkrete Frage klar und vollständig beantworten. Genau deshalb sind ein Ratgeber-Bereich und ausführliche Antworten auf häufige Fragen so wertvoll: Sie sind das Material, aus dem die KI ihre Empfehlungen baut.",
          "Wichtig ist Regelmäßigkeit und thematische Tiefe. Wer zu seinem Fachgebiet immer wieder hilfreiche Inhalte veröffentlicht, wird von den Systemen mit der Zeit als Autorität für dieses Thema eingeordnet und häufiger genannt.",
        ],
      },
      {
        heading: "Der Vorsprung liegt im Handeln jetzt",
        paragraphs: [
          "KI-Suche ist noch jung, und die meisten kleinen Betriebe haben sich darauf nicht eingestellt. Genau darin liegt die Chance: Wer heute die Grundlagen sauber legt, sichert sich einen Vorsprung, den Nachzügler später nur schwer aufholen. Sichtbarkeit baut sich über Zeit auf, deshalb zahlt sich jeder frühe Schritt später doppelt aus.",
        ],
        link: { label: "Suchmaschinenoptimierung, die auch KI-Systeme versteht", href: "/suchmaschinenoptimierung" },
      },
    ],
    faqs: [
      {
        q: "Ersetzt die KI-Suche das klassische Google?",
        a: "Nein, sie ergänzt es. Google bleibt wichtig, aber KI-Übersichten und Werkzeuge wie ChatGPT oder Perplexity kommen als zusätzliche Ebene dazu. Wer beide bedienen will, braucht saubere Inhalte und eine technisch klare Website, denn die Grundlagen sind für beide fast identisch.",
      },
      {
        q: "Wie werde ich von ChatGPT oder Perplexity empfohlen?",
        a: "Indem Ihre Website leicht lesbar und vertrauenswürdig ist: klare Inhalte, die echte Fragen beantworten, strukturierte Daten, ein gepflegtes Google-Profil, gute Bewertungen und einheitliche Kontaktdaten. So kann die KI Sie sicher erkennen, einordnen und als Quelle nennen.",
      },
      {
        q: "Verliere ich Besucher, wenn die KI die Antwort direkt zeigt?",
        a: "Manche Informationssuchen enden künftig ohne Klick. Aber wer als empfohlener Anbieter genannt wird, bekommt genau die Menschen mit Kaufabsicht. Entscheidend ist deshalb, nicht nur gefunden, sondern als konkrete Empfehlung genannt zu werden.",
      },
    ],
    related: [
      { label: "Suchmaschinenoptimierung, die auch KI-Systeme versteht", href: "/suchmaschinenoptimierung" },
      { label: "SEO oder Google Ads?", href: "/ratgeber/seo-oder-google-ads" },
      { label: "Was bringt eine professionelle Website?", href: "/ratgeber/professionelle-website-vorteile" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "seo-oder-google-ads",
    category: "Grundlagen",
    title: "SEO oder Google Ads: was lohnt sich für kleine Unternehmen?",
    metaTitle: "SEO oder Google Ads: was lohnt sich? Vergleich | Ratgeber",
    description:
      "SEO oder Google Ads für kleine Unternehmen? Der ehrliche Vergleich: Kosten, Geschwindigkeit, Nachhaltigkeit und wann sich welcher Weg lohnt.",
    datePublished: "2026-08-02",
    dateModified: "2026-09-09",
    readingTime: "6 Min.",
    intro: [
      "Wer online mehr Kunden gewinnen will, stößt schnell auf zwei Wege: bei Google ganz oben in den bezahlten Anzeigen erscheinen (Google Ads) oder durch Suchmaschinenoptimierung (SEO) in den normalen, unbezahlten Ergebnissen nach oben kommen. Beide führen zum Ziel, funktionieren aber völlig unterschiedlich.",
      "Die Frage ist nicht, welcher Weg grundsätzlich besser ist, sondern welcher zu Ihrer Situation passt. Dieser Vergleich hilft bei der Entscheidung.",
    ],
    sections: [
      {
        heading: "Google Ads: schnell, aber laufende Kosten",
        paragraphs: [
          "Mit Google Ads stehen Sie innerhalb weniger Stunden ganz oben, für genau die Suchbegriffe, die Sie wählen. Das ist der große Vorteil: sofortige Sichtbarkeit und planbare Anfragen. Sie zahlen pro Klick, und sobald Sie das Budget abschalten, verschwindet die Sichtbarkeit wieder.",
          "Google Ads eignet sich besonders, wenn Sie schnell Anfragen brauchen, ein neues Angebot testen wollen oder in einem umkämpften Markt kurzfristig sichtbar sein müssen. Der Erfolg steht und fällt aber mit der richtigen Einrichtung, sonst verbrennt man Budget für Klicks, die nichts bringen.",
        ],
      },
      {
        heading: "SEO: langsamer, dafür nachhaltig",
        paragraphs: [
          "Suchmaschinenoptimierung bringt Sie in die unbezahlten Ergebnisse. Das dauert seine Zeit, wirkt dafür aber dauerhaft und ohne Klickkosten. Eine Seite, die für einen wichtigen Suchbegriff gut platziert ist, bringt über Monate und Jahre immer wieder Anfragen, ohne dass jeder Besucher extra kostet.",
          "Gerade für lokale Betriebe ist SEO stark, weil die Konkurrenz vor Ort meist überschaubar ist. Wer sein Google-Profil und seine Website konsequent pflegt, kann in der eigenen Region dauerhaft ganz vorn stehen.",
          "Weil SEO eine Weile braucht, bevor sie trägt, wiegt die Wahl des Dienstleisters hier schwerer als bei Anzeigen. Bei Google Ads sehen Sie nach wenigen Tagen, ob etwas passiert. Bei SEO merken Sie eine schlechte Zusammenarbeit oft erst nach Monaten.",
          "Und nicht jede Wartezeit ist eine Wartezeit. Manchmal steht die Seite gar nicht im Rennen, weil sie technisch blockiert ist oder es zu der Suche schlicht keine passende Seite auf ihr gibt. Bevor Sie auf Geduld setzen, lohnt sich deshalb ein kurzer Blick auf die üblichen Ursachen.",
        ],
        link: { label: "Woran Sie eine gute SEO-Agentur erkennen", href: "/ratgeber/seo-agentur-erkennen" },
        links: [
          { label: "Die häufigsten Gründe, warum eine Seite nicht auftaucht", href: "/ratgeber/website-nicht-bei-google-gefunden" },
        ],
      },
      {
        heading: "Der direkte Vergleich",
        paragraphs: [
          "Kurz zusammengefasst unterscheiden sich beide Wege vor allem in Geschwindigkeit, Kostenstruktur und Haltbarkeit der Wirkung.",
        ],
        bullets: [
          "Geschwindigkeit: Ads wirken sofort, SEO braucht Wochen bis Monate",
          "Kosten: Ads kosten pro Klick laufend, SEO vor allem einmalig plus Pflege",
          "Nachhaltigkeit: Ads-Sichtbarkeit endet mit dem Budget, SEO wirkt weiter",
          "Vertrauen: Viele Nutzer klicken lieber auf unbezahlte Ergebnisse",
        ],
        link: { label: "Was SEO kostet und ab wann es sich rechnet", href: "/ratgeber/was-seo-kostet" },
      },
      {
        heading: "Die beste Antwort ist meist die Kombination",
        paragraphs: [
          "In der Praxis ist es selten ein Entweder-oder. Ein bewährter Weg ist, mit Google Ads schnell die ersten Anfragen zu holen und parallel die Grundlage für gute unbezahlte Platzierungen zu legen. Sobald SEO greift, kann das Werbebudget sinken, weil ein Teil der Anfragen dann kostenlos über die Suche kommt.",
          "Wichtig ist, beides auf ein solides Fundament zu stellen: eine schnelle, überzeugende Website. Ohne die verpufft sowohl das Werbebudget als auch die SEO-Arbeit, weil die Besucher zwar kommen, aber nicht zu Kunden werden.",
        ],
        link: { label: "Unsere Google-Ads-Betreuung im Überblick", href: "/google-ads" },
      },
    ],
    faqs: [
      {
        q: "Was ist günstiger, SEO oder Google Ads?",
        a: "Langfristig ist SEO meist günstiger, weil keine Kosten pro Klick anfallen. Google Ads verursacht laufende Kosten, liefert dafür aber sofort Ergebnisse. Kurzfristig ist Ads schneller, langfristig ist SEO wirtschaftlicher.",
      },
      {
        q: "Wie lange dauert es, bis SEO wirkt?",
        a: "Das hängt vom Wettbewerb ab. Bei lokalen Suchbegriffen sind oft schon nach einigen Wochen erste Verbesserungen sichtbar, spürbare Ergebnisse meist nach einigen Monaten. Werbung liefert dagegen sofort Anfragen und eignet sich gut, um diese Anfangszeit zu überbrücken.",
      },
      {
        q: "Kann ich mit beidem gleichzeitig starten?",
        a: "Ja, und oft ist genau das der beste Weg. Google Ads bringt die schnellen Anfragen, SEO baut parallel die dauerhafte Sichtbarkeit auf. Voraussetzung ist eine gute Website, auf der die Besucher tatsächlich zu Anfragen werden.",
      },
    ],
    related: [
      { label: "Unser Angebot zur Suchmaschinenoptimierung", href: "/suchmaschinenoptimierung" },
      { label: "Google Ads Betreuung", href: "/google-ads" },
      { label: "Woran Sie eine gute SEO-Agentur erkennen", href: "/ratgeber/seo-agentur-erkennen" },
      { label: "Was SEO kostet und ab wann es sich rechnet", href: "/ratgeber/was-seo-kostet" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
      { label: "Was bringt eine professionelle Website?", href: "/ratgeber/professionelle-website-vorteile" },
    ],
  },

  {
    slug: "seo-agentur-erkennen",
    category: "Grundlagen",
    title: "Woran Sie eine gute SEO-Agentur erkennen, und woran eine schlechte",
    metaTitle: "Gute SEO-Agentur erkennen: die Warnzeichen | Ratgeber",
    description:
      "Woran Sie eine gute SEO-Agentur erkennen und woran eine unseriöse: die Versprechen, bei denen Sie hellhörig werden, und die Fragen fürs erste Gespräch.",
    datePublished: "2026-08-25",
    dateModified: "2026-08-25",
    readingTime: "6 Min.",
    intro: [
      "Wer nach einer SEO-Agentur sucht, bekommt Hunderte Treffer und fast überall dieselben Sätze: mehr Sichtbarkeit, mehr Anfragen, ganz nach oben bei Google. Für einen Handwerksbetrieb, ein Restaurant oder eine Reinigungsfirma ist von außen kaum zu erkennen, wer davon tatsächlich arbeitet und wer nur gut verkauft.",
      "Es gibt aber Merkmale, die sich prüfen lassen, ohne dass Sie selbst Fachmann sein müssen. Einen Teil davon nennt Google in seiner eigenen Anleitung für Website-Betreiber, die einen SEO-Dienstleister suchen. Dieser Ratgeber fasst zusammen, worauf Sie achten, bevor Sie unterschreiben.",
    ],
    sections: [
      {
        heading: "Das eine Versprechen, das niemand halten kann",
        paragraphs: [
          "Wenn ein Anbieter Ihnen Platz eins bei Google garantiert, ist das Gespräch im Grunde beendet. Google schreibt in seiner Anleitung zur Auswahl eines SEO-Dienstleisters wörtlich, dass niemand eine Platzierung auf Platz eins garantieren kann. Die Reihenfolge der Ergebnisse entsteht aus einem Verfahren, auf das kein Dienstleister direkten Zugriff hat, und sie verändert sich laufend.",
          "Wer sein Handwerk beherrscht, sagt Ihnen deshalb, was er tut und woran Sie den Fortschritt gemeinsam messen. Er sagt Ihnen nicht, welchen Platz Sie in welcher Woche belegen werden.",
        ],
      },
      {
        heading: "Die Warnzeichen, vor denen Google selbst warnt",
        paragraphs: [
          "Google nennt Website-Betreibern eine Reihe von Mustern, bei denen sie vorsichtig sein sollen. Wer eines davon erlebt, sollte genauer hinschauen.",
        ],
        bullets: [
          "Der Kontakt kommt unaufgefordert per E-Mail, oft mit einer angeblichen Fehleranalyse Ihrer Seite",
          "Der Anbieter erklärt nicht klar, was er konkret tun wird, oder behandelt seine Vorgehensweise als Geheimnis",
          "Er behauptet eine besondere Beziehung zu Google oder eine bevorzugte Anmeldung Ihrer Seite",
          "Er garantiert bestimmte Platzierungen",
          "Er verkauft Linkpakete oder die Anmeldung bei tausenden Suchmaschinen",
        ],
      },
      {
        heading: "Warum gekaufte Links das teuerste Angebot sind",
        paragraphs: [
          "Der letzte Punkt verdient eine eigene Erklärung, weil er so oft verkauft wird. Links von anderen Websites sind ein echter Faktor, aber Google zählt das Kaufen und Verkaufen von Links zu Rankingzwecken ausdrücklich zu den Spam-Praktiken. Dazu gehört auch, Waren oder Leistungen gegen Links zu tauschen.",
          "Die Folge steht ebenso klar in den Richtlinien: Seiten, die dagegen verstoßen, können schlechter platziert werden oder gar nicht mehr in den Ergebnissen erscheinen. Das Risiko trägt dabei nicht die Agentur, sondern Ihre Domain. Wenn die Zusammenarbeit endet, bleiben die gekauften Links und das Problem bei Ihnen.",
        ],
      },
      {
        heading: "Woran Sie erkennen, dass jemand wirklich arbeitet",
        paragraphs: [
          "Die Gegenprobe ist einfacher, als sie klingt. Ein guter Anbieter kann drei Dinge: fertige Arbeiten zeigen, in normalen Worten erklären was er vorhat, und offenlegen, was er an Ihrer Website verändert.",
        ],
        bullets: [
          "Er zeigt Beispiele abgeschlossener Projekte, nicht nur eine Wand voller Kundenlogos",
          "Er arbeitet nach den offiziellen Vorgaben von Google, nicht gegen sie",
          "Er kann sagen, was er in Ihrer Branche bereits gemacht hat",
          "Er teilt Ihnen jede Änderung mit, die er an Ihrer Seite vornimmt",
          "Er sagt Ihnen, welche Art von Ergebnis er erwartet und woran Sie es messen werden",
        ],
      },
      {
        heading: "Die Zugänge gehören Ihnen, nicht der Agentur",
        paragraphs: [
          "Ein Punkt, der in Verkaufsgesprächen selten vorkommt und später wehtut: Wem gehören am Ende Domain, Website, Google-Unternehmensprofil und der Zugang zur Search Console?",
          "Eine faire Zusammenarbeit klärt das vorher und schriftlich. Sie sollten jederzeit selbst in Ihre Search Console schauen können, und die Domain sollte auf Ihren Betrieb laufen, nicht auf den Dienstleister. Wer hier ausweicht, baut eine Abhängigkeit auf, die mit der Qualität der Arbeit nichts zu tun hat.",
        ],
        bullets: [
          "Die Domain ist auf Ihren Betrieb registriert",
          "Sie haben eigenen Zugang zur Search Console und zum Google-Unternehmensprofil",
          "Texte und Bilder bleiben nach Vertragsende nutzbar",
          "Es steht schriftlich, was bei einem Wechsel übergeben wird",
        ],
      },
      {
        heading: "Berichte, die man tatsächlich lesen kann",
        paragraphs: [
          "Viele Berichte aus laufenden SEO-Betreuungen bestehen aus Diagrammen, die gut aussehen und wenig sagen. Der hauseigene Sichtbarkeitsindex eines Werkzeugherstellers, die Zahl bearbeiteter Suchbegriffe, die Menge gesetzter Links: das misst Aufwand, nicht Wirkung.",
          "Was für Ihren Betrieb zählt, steht in der Google Search Console, und dieser Zugang kostet nichts. Dort sehen Sie, für welche Suchanfragen Sie erscheinen, auf welcher Position, wie oft geklickt wird. Ein Bericht, der genau diese Zahlen erklärt und daraus die nächsten Schritte ableitet, ist mehr wert als zehn Seiten Grafik.",
        ],
      },
      {
        heading: "Muss die Agentur bei Ihnen um die Ecke sitzen?",
        paragraphs: [
          "Für Ihre Sichtbarkeit in der lokalen Suche zählt, was auf Ihrer Website und in Ihrem Google-Unternehmensprofil steht. Wo Ihr Dienstleister sitzt, spielt dafür keine Rolle. Entscheidend ist etwas anderes: ob er den Markt kennt, in dem Sie verkaufen. Wie dicht Ihr Gewerk in Ihrer Region besetzt ist, welche Betriebsgrößen dort üblich sind und wonach Ihre Kunden tatsächlich suchen, das entscheidet darüber, welche Inhalte gebraucht werden.",
          "Die Zusammenarbeit selbst läuft ohnehin meist aus der Ferne, per Telefon, Videocall und WhatsApp. Wichtiger als die Entfernung ist, dass Sie einen festen Ansprechpartner haben und eine Antwort bekommen, wenn Sie fragen. Wie das in der Praxis aussieht, steht auf unserer Seite zur Suchmaschinenoptimierung.",
        ],
        link: { label: "So gehen wir Suchmaschinenoptimierung für kleine Betriebe an", href: "/suchmaschinenoptimierung" },
      },
      {
        heading: "Fünf Fragen, die im ersten Gespräch Klarheit bringen",
        paragraphs: [
          "Sie brauchen kein Fachwissen, um einen Anbieter einzuschätzen. Es reicht, ein paar Fragen zu stellen und darauf zu achten, ob eine verständliche Antwort kommt oder ob ausgewichen wird. Google empfiehlt Website-Betreibern genau diese Richtung.",
        ],
        bullets: [
          "Können Sie mir Beispiele Ihrer bisherigen Arbeit zeigen?",
          "Wie lange machen Sie das schon?",
          "Was haben Sie in meiner Branche bereits umgesetzt?",
          "Welche Änderungen nehmen Sie an meiner Seite vor, und erfahre ich von jeder einzelnen?",
          "Welches Ergebnis erwarten Sie, und woran werden wir es messen?",
        ],
      },
    ],
    faqs: [
      {
        q: "Kann eine SEO-Agentur Platz eins bei Google garantieren?",
        a: "Nein. Google schreibt in seiner eigenen Anleitung ausdrücklich, dass niemand eine Platzierung auf Platz eins garantieren kann. Wer es trotzdem verspricht, verkauft entweder etwas, das er nicht liefern kann, oder arbeitet mit Methoden, die Ihrer Domain schaden.",
      },
      {
        q: "Woran erkenne ich ein unseriöses SEO-Angebot?",
        a: "Typisch sind unaufgeforderte E-Mails mit einer angeblichen Fehleranalyse, Garantien auf bestimmte Platzierungen, eine behauptete Sonderbeziehung zu Google und der Verkauf von Linkpaketen. Google warnt Website-Betreiber vor genau diesen Mustern.",
      },
      {
        q: "Muss eine SEO-Agentur in meiner Stadt sitzen?",
        a: "Nein. Für die lokale Suche zählt, was auf Ihrer Website und in Ihrem Google-Unternehmensprofil steht, nicht der Sitz des Dienstleisters. Wichtig ist, dass er den Markt kennt, in dem Sie verkaufen, und dass Sie ihn erreichen, wenn Sie eine Frage haben.",
      },
      {
        q: "Was sollte ich vor der Zusammenarbeit schriftlich klären?",
        a: "Wem Domain, Website und Zugänge gehören, welche Leistungen enthalten sind, wie berichtet wird und was bei einem Wechsel übergeben wird. Eigene Zugänge zur Search Console und zum Google-Unternehmensprofil sollten Sie in jedem Fall behalten.",
      },
    ],
    related: [
      { label: "Website selbst bauen oder Agentur beauftragen?", href: "/ratgeber/website-selbst-oder-agentur" },
      { label: "Unser Angebot zur Suchmaschinenoptimierung", href: "/suchmaschinenoptimierung" },
      { label: "Was SEO kostet und ab wann es sich rechnet", href: "/ratgeber/was-seo-kostet" },
      { label: "SEO oder Google Ads im Vergleich", href: "/ratgeber/seo-oder-google-ads" },
      { label: "Lokale SEO und Google Maps erklärt", href: "/ratgeber/lokale-seo-google-maps" },
      { label: "Wer hinter Mehr Auftrag steckt", href: "/ueber-uns" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "was-seo-kostet",
    category: "Grundlagen",
    title: "Was SEO kostet und ab wann es sich rechnet",
    metaTitle: "Was kostet SEO? Preis, Nutzen, Warnzeichen | Ratgeber",
    description:
      "Was SEO-Beratung kostet, wovon der Preis abhängt und wie Sie selbst ausrechnen, ab wann sich Suchmaschinenoptimierung für Ihren Betrieb trägt.",
    datePublished: "2026-08-25",
    dateModified: "2026-08-25",
    readingTime: "6 Min.",
    intro: [
      "Was kostet SEO? Die ehrliche Antwort ist unbequem: Es gibt keinen Listenpreis. Wer Ihnen eine Zahl nennt, ohne Ihre Website und Ihren Wettbewerb angesehen zu haben, rät.",
      "Das heißt aber nicht, dass Sie im Dunkeln stehen. Sie können genau verstehen, wovon der Preis abhängt, Sie können ein unseriöses Angebot erkennen, und Sie können selbst ausrechnen, ab wann sich die Sache für Ihren Betrieb trägt. Darum geht es hier.",
    ],
    sections: [
      {
        heading: "Warum es keinen Listenpreis gibt",
        paragraphs: [
          "Suchmaschinenoptimierung ist keine Ware mit festem Umfang, sondern Arbeit an einem konkreten Zustand. Bei dem einen Betrieb steht eine technisch saubere Website, das Google-Unternehmensprofil ist gepflegt und es fehlen nur Inhalte zu einzelnen Leistungen. Bei dem anderen lädt die Seite langsam, bricht auf dem Handy und die Firmendaten stehen in jedem Verzeichnis anders.",
          "Zwei Betriebe im selben Gewerk können deshalb völlig unterschiedliche Rechnungen bekommen, ohne dass einer von beiden übervorteilt wird. Der Preis bildet ab, wie viel Arbeit zwischen dem heutigen Zustand und dem Ziel liegt.",
        ],
      },
      {
        heading: "Wovon der Preis tatsächlich abhängt",
        paragraphs: [
          "Wenn Sie Angebote vergleichen, hilft es zu wissen, welche Stellschrauben den Aufwand bewegen. Es sind im Kern sechs.",
        ],
        bullets: [
          "Der Zustand Ihrer Website: eine schnelle, saubere Seite braucht weniger Vorarbeit als eine, die erst repariert werden muss",
          "Wie viele Leistungen sichtbar werden sollen: eine einzelne Leistung ist weniger Arbeit als ein ganzer Leistungskatalog",
          "Wie viele Orte Sie erreichen wollen",
          "Wie dicht Ihr Gewerk in Ihrem Markt besetzt ist",
          "Ob Texte und Bilder vorhanden sind oder erst entstehen müssen",
          "Ob einmal aufgeräumt werden soll oder ob es eine laufende Betreuung wird",
        ],
      },
      {
        heading: "Einmalige Arbeit und laufende Betreuung sind zwei Paar Schuhe",
        paragraphs: [
          "Die Grundoptimierung ist ein Projekt mit Anfang und Ende: Technik in Ordnung bringen, Struktur klären, je Leistung eine eigene Seite, Google-Unternehmensprofil sauber aufsetzen, Firmendaten überall angleichen. Das ist irgendwann fertig.",
          "Die laufende Betreuung ist etwas anderes. Sie ist Pflege, weil Ihre Wettbewerber weiterarbeiten und Google seine Bewertung laufend ändert. Wer beides in einen Topf wirft, vergleicht Angebote, die nicht vergleichbar sind. Fragen Sie deshalb bei jedem Angebot: Was ist einmalig, was kommt monatlich wieder, was genau ist enthalten, und was passiert, wenn ich die Betreuung beende?",
        ],
      },
      {
        heading: "Woran Sie ein unseriöses Angebot erkennen",
        paragraphs: [
          "Beim Preis zeigt sich Unseriosität meist früher als bei der Arbeit selbst. Diese Muster sollten Sie stutzig machen.",
        ],
        bullets: [
          "Eine Pauschale wird genannt, bevor jemand Ihre Seite und Ihren Wettbewerb angesehen hat",
          "Das Angebot nennt nur einen Monatsbetrag, aber keinen Umfang",
          "Eine lange Mindestlaufzeit, aus der Sie nicht herauskommen",
          "Bestimmte Platzierungen werden garantiert, was laut Google niemand kann",
          "Links werden als Paket verkauft, obwohl Google den Kauf von Links zu den Spam-Praktiken zählt",
          "Der Bericht misst Aufwand statt Wirkung: Zahl der bearbeiteten Suchbegriffe, Menge gesetzter Links, hauseigene Sichtbarkeitsindizes",
        ],
      },
      {
        heading: "Der Platz selbst ist nicht käuflich",
        paragraphs: [
          "Ein Missverständnis hält sich hartnäckig: dass man sich bei Google in die unbezahlten Ergebnisse einkaufen könne. Google schreibt selbst, dass das Erscheinen in den organischen Suchergebnissen nichts kostet. Was Sie bezahlen, ist also die Arbeit an Ihrer Website und an Ihrem Profil, nicht der Platz in der Liste.",
          "Das ist der wichtigste Unterschied zu Anzeigen. Bei Google Ads kaufen Sie Klicks, und die Sichtbarkeit endet in dem Moment, in dem das Budget aus ist. Bei der Suchmaschinenoptimierung bleibt die Arbeit an Ihrer Seite, auch wenn Sie die Betreuung pausieren. Ihre Positionen brechen dann nicht sofort weg, verlieren aber mit der Zeit an Boden, weil andere weitermachen.",
        ],
      },
      {
        heading: "Ab wann es sich rechnet: die Rechnung, die nur Sie machen können",
        paragraphs: [
          "Keine Agentur kann Ihnen sagen, ab wann sich SEO für Sie lohnt, weil dafür drei Größen nötig sind, die Sie besser kennen als jeder Dienstleister: was ein durchschnittlicher Auftrag bei Ihnen einbringt, wie viele Anfragen Sie brauchen, bis daraus ein Auftrag wird, und wie lange ein gewonnener Kunde bei Ihnen bleibt.",
          "Aus diesen drei Zahlen ergibt sich, was Ihnen eine zusätzliche Anfrage im Monat wert ist. Genau dagegen rechnen Sie die Kosten, nicht gegen ein Bauchgefühl. Für einen Metallbauer mit hohen Auftragswerten kann sich der Aufwand schon bei wenigen zusätzlichen Anfragen tragen. Ein Betrieb mit vielen kleinen Aufträgen braucht entsprechend mehr, dafür kommen die Anfragen dort meist häufiger.",
          "Ein Punkt, der in dieser Rechnung gern vergessen wird: Anfragen über die eigene Website kosten keine Vermittlungsgebühr. Wer heute den Großteil seiner Aufträge über Portale bekommt, sollte deren Provision mit in die Gegenrechnung nehmen.",
        ],
        link: { label: "So gehen wir Suchmaschinenoptimierung für kleine Betriebe an", href: "/suchmaschinenoptimierung" },
      },
      {
        heading: "Warum der Ort im Preis auftaucht, der Sitz der Agentur aber nicht",
        paragraphs: [
          "Wer nach Suchmaschinenoptimierung für Hanau, Offenbach oder eine andere Stadt sucht, meint fast nie den Sitz des Dienstleisters, sondern die eigene Sichtbarkeit vor Ort. Und die kostet je nach Ort unterschiedlich viel Arbeit.",
          "In einem Ort, in dem nur eine Handvoll Betriebe Ihres Gewerks um dieselbe Suche konkurrieren, reicht oft eine saubere Grundlage. In einer Großstadt, in der viele Anbieter um dieselbe Suche konkurrieren, ist deutlich mehr nötig, bis Sie oben ankommen. Was den Preis bewegt, ist also der Wettbewerb in Ihrem Markt, nicht die Entfernung zwischen Ihnen und dem, der die Arbeit macht.",
        ],
      },
      {
        heading: "Was passiert, bevor Sie etwas bezahlen",
        paragraphs: [
          "Bei uns steht am Anfang ein Blick auf Ihre aktuelle Sichtbarkeit und ein Entwurf. Beides kostet Sie nichts und verpflichtet Sie zu nichts. Erst danach steht ein fester Preis im Raum, mit klar benanntem Umfang, damit Sie wissen, wofür Sie bezahlen.",
          "Eine Pauschale ohne Blick auf Ihren Wettbewerb nennen wir bewusst nicht. Nicht aus Geheimniskrämerei, sondern weil eine solche Zahl entweder deutlich zu hoch wäre, um jeden Fall abzudecken, oder zu niedrig, um die Arbeit wirklich zu machen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Was kostet Suchmaschinenoptimierung für einen kleinen Betrieb?",
        a: "Es gibt keinen Listenpreis, weil der Aufwand vom Zustand Ihrer Website, von der Zahl der Leistungen und Orte und vom Wettbewerb in Ihrem Markt abhängt. Seriös wird ein Preis erst genannt, wenn jemand beides angesehen hat. Bei uns gibt es vorab einen Blick auf Ihre Sichtbarkeit und einen Entwurf ohne Kosten, danach einen festen Preis mit benanntem Umfang.",
      },
      {
        q: "Ist SEO teurer als Google Ads?",
        a: "Die Kostenstruktur ist eine andere. Bei Anzeigen zahlen Sie für jeden Klick, und die Sichtbarkeit endet mit dem Budget. Bei SEO bezahlen Sie Arbeit, die an Ihrer Website bleibt. Google weist selbst darauf hin, dass das Erscheinen in den unbezahlten Ergebnissen nichts kostet, bezahlt wird also die Arbeit, nicht der Platz.",
      },
      {
        q: "Ab wann rechnet sich SEO?",
        a: "Sobald der Wert der zusätzlich gewonnenen Aufträge über den Kosten liegt. Diese Rechnung können nur Sie aufmachen, weil Sie wissen, was ein Auftrag bei Ihnen einbringt und wie viele Anfragen Sie dafür brauchen. Bei hohen Auftragswerten genügen wenige zusätzliche Anfragen, bei kleinen Beträgen braucht es entsprechend mehr.",
      },
      {
        q: "Was bringt eine SEO-Beratung, bevor ich Geld ausgebe?",
        a: "Die Beratung klärt, woran es bei Ihnen tatsächlich liegt. Ob Technik, Inhalte oder das Google-Unternehmensprofil der Engpass sind, sieht man erst nach einem Blick auf die Zahlen. Ohne diese Klärung wird oft das optimiert, was ohnehin schon funktioniert, und das ist der teuerste Weg.",
      },
      {
        q: "Kann ich einen Teil selbst machen und dadurch sparen?",
        a: "Ja. Das Google-Unternehmensprofil pflegen, Fotos aktuell halten, Bewertungen sammeln und auf sie antworten kostet vor allem Ihre Zeit. Auch der Zugang zur Google Search Console ist kostenlos, dort sehen Sie selbst, für welche Suchanfragen Sie erscheinen. Aufwendiger wird es bei Technik, Struktur und eigenen Seiten je Leistung.",
      },
    ],
    related: [
      { label: "Unser Angebot zur Suchmaschinenoptimierung", href: "/suchmaschinenoptimierung" },
      { label: "Woran Sie eine gute SEO-Agentur erkennen", href: "/ratgeber/seo-agentur-erkennen" },
      { label: "SEO oder Google Ads im Vergleich", href: "/ratgeber/seo-oder-google-ads" },
      { label: "Website bringt keine Anfragen: die Ursachen", href: "/website-bringt-keine-anfragen" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "website-selbst-oder-agentur",
    category: "Grundlagen",
    title: "Baukasten, WordPress oder Agentur: was kleine Betriebe unterscheidet",
    metaTitle: "Baukasten, WordPress oder Agentur? Vergleich | Ratgeber",
    description:
      "Baukasten selbst bauen, WordPress nehmen oder eine Agentur beauftragen? Kosten, Zeitaufwand und Ergebnis im ehrlichen Vergleich für kleine Betriebe.",
    datePublished: "2026-08-02",
    dateModified: "2026-10-13",
    readingTime: "6 Min.",
    intro: [
      "Eine Website muss her, und sofort stellt sich die Frage: selbst machen mit einem Baukasten oder eine Agentur beauftragen? Beide Wege haben ihre Berechtigung, und die richtige Antwort hängt weniger vom Budget ab als davon, was die Website leisten soll und wie viel Zeit Sie haben.",
      "Dieser Beitrag vergleicht beide Wege ehrlich, inklusive der Punkte, die in Werbeversprechen gern verschwiegen werden.",
    ],
    sections: [
      {
        heading: "Der Baukasten: günstig im Preis, teuer an Zeit",
        paragraphs: [
          "Baukastensysteme werben mit einer Website in wenigen Minuten. Für einen einfachen Auftritt kann das reichen, und die monatlichen Kosten sind niedrig. Der Haken liegt woanders: Ein wirklich gutes Ergebnis kostet viele Stunden Einarbeitung, und diese Zeit fehlt im Betrieb.",
          "Dazu kommt, dass Baukasten-Seiten technisch oft nicht optimal sind: langsamere Ladezeiten, eingeschränkte Möglichkeiten bei der Suchmaschinenoptimierung und ein Design, das man vielen anderen Seiten ansieht. Für einen reinen Steckbrief ist das in Ordnung, für ein aktives Werkzeug zur Kundengewinnung selten.",
        ],
        link: { label: "Woran Kunden einen professionellen Webauftritt erkennen", href: "/ratgeber/professionelle-website-vorteile" },
      },
      {
        heading: "Die Agentur: mehr Investition, dafür ein Werkzeug",
        paragraphs: [
          "Eine Agentur kostet mehr als ein Baukasten, liefert dafür aber ein Ergebnis, das auf Kundengewinnung ausgelegt ist: ein individuelles Design, das zu Ihrer Marke passt, technisch schnell und für Google optimiert, mit durchdachten Wegen zur Kontaktaufnahme. Und vor allem: Sie müssen sich um nichts kümmern und gewinnen Ihre Zeit für Ihr eigentliches Geschäft zurück. Das gilt auch für die Abstimmung selbst: Für eine gute Website muss niemand in Ihren Betrieb kommen, Telefon, WhatsApp und ein Entwurf als Link reichen vollkommen aus.",
          "Der eigentliche Unterschied ist nicht die Optik, sondern das Ergebnis. Eine gut gemachte Website bringt Anfragen. Eine schnell selbstgebaute steht meist nur da. Bei einer professionellen Umsetzung sollte außerdem von Anfang an mitgedacht werden, wie die Seite bei Google und in KI-Systemen gefunden wird.",
          "Zur technischen Umsetzung gehört auch die Frage, wer am Ende die Adresse und den Serverplatz in der Hand hält. Wer diese beiden Bausteine einmal auseinandersortiert hat, liest jedes Angebot anders.",
        ],
        link: { label: "Was Domain und Web Hosting eigentlich unterscheidet", href: "/ratgeber/hosting-und-domain-erklaert" },
        links: [{ label: "Wie eine Website ohne einen einzigen Termin im Betrieb entsteht", href: "/ratgeber/website-erstellen-lassen-ohne-termin" }],
      },
      {
        heading: "Die versteckten Kosten des Selbermachens",
        paragraphs: [
          "Selbst bauen ist selten wirklich kostenlos. Neben der Zeit kommen oft Kosten für Vorlagen, zusätzliche Funktionen, Bildlizenzen und Rechtssicherheit dazu. Und wenn die Seite am Ende keine Anfragen bringt, ist die eigentliche Rechnung der entgangene Umsatz, der viel höher liegt als jede Agenturrechnung.",
        ],
        bullets: [
          "Zeitaufwand für Einarbeitung und Pflege",
          "Zusatzkosten für Vorlagen, Funktionen und Bilder",
          "Rechtssicherheit (Impressum, Datenschutz) selbst verantworten",
          "Verlorene Anfragen, wenn die Seite nicht überzeugt",
        ],
      },
      {
        heading: "Was passt zu wem?",
        paragraphs: [
          "Ein Baukasten kann reichen, wenn Sie technisch fit sind, Zeit mitbringen und nur eine einfache Visitenkarte im Netz brauchen. Sobald die Website aktiv Kunden bringen soll, Sie Ihre Zeit lieber in Ihr Geschäft stecken oder Wert auf einen professionellen Eindruck legen, ist die Agentur meist die wirtschaftlichere Wahl, weil sie sich über die zusätzlichen Anfragen bezahlt macht.",
          "Fällt die Wahl auf eine Agentur, bleibt eine zweite Frage offen, die im Angebot oft nur in einem Nebensatz steht: ob die Seite mit WordPress gebaut oder individuell programmiert wird. Davon hängen Wartung, Ladezeit und die Frage ab, wer später Änderungen macht.",
        ],
        link: { label: "Was ein Relaunch der bestehenden Seite kostet und wie er abläuft", href: "/website-relaunch" },
        links: [{ label: "WordPress oder individuell gebaut: was wirklich besser passt", href: "/ratgeber/wordpress-oder-individuell" }],
      },
    ],
    faqs: [
      {
        q: "Ist eine selbst gebaute Website schlechter für Google?",
        a: "Nicht zwangsläufig, aber Baukastensysteme sind technisch oft eingeschränkt, etwa bei Ladezeit und den Möglichkeiten der Suchmaschinenoptimierung. Eine professionell gebaute Seite lässt sich gezielter für gute Platzierungen und für KI-Systeme optimieren.",
      },
      {
        q: "Lohnt sich eine Agentur für einen kleinen Betrieb überhaupt?",
        a: "Wenn die Website Anfragen bringen soll, meist ja. Schon wenige zusätzliche Aufträge im Jahr decken die Kosten. Der größte Gewinn ist oft die gesparte Zeit, die Sie sonst in Einarbeitung und Pflege stecken würden.",
      },
      {
        q: "Kann ich später von einem Baukasten zu einer Agentur wechseln?",
        a: "Ja, das ist jederzeit möglich. Häufig wird eine bestehende Seite dabei neu und sauber aufgebaut, weil sich Baukasten-Inhalte nicht eins zu eins übernehmen lassen. Der Umstieg lohnt sich meist genau dann, wenn die bisherige Seite zu wenig Anfragen bringt.",
      },
    ],
    related: [
      { label: "Was bringt eine professionelle Website?", href: "/ratgeber/professionelle-website-vorteile" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
      { label: "Grafik- & Corporate Design", href: "/grafikdesign" },
    ],
  },

  {
    slug: "professionelle-website-vorteile",
    category: "Grundlagen",
    title: "Professioneller Webauftritt: was ein guter Internetauftritt kleinen Betrieben bringt",
    metaTitle: "Professioneller Webauftritt: was er Betrieben bringt",
    description:
      "Was einen professionellen Webauftritt ausmacht, woran Kunden einen schwachen Internetauftritt erkennen und was eine gute Webpräsenz Ihrem Betrieb bringt.",
    datePublished: "2026-08-02",
    dateModified: "2026-10-31",
    readingTime: "7 Min.",
    intro: [
      "Braucht mein Betrieb wirklich einen professionellen Webauftritt, oder reicht ein Eintrag bei Google und ein bisschen Social Media? Diese Frage stellen sich viele Selbstständige, und die ehrliche Antwort lautet: Ein professioneller Internetauftritt ist selten Selbstzweck, aber er ist der Punkt, an dem aus Interesse ein Auftrag wird.",
      "Dieser Ratgeber klärt zuerst, was einen professionellen Webauftritt überhaupt ausmacht und woran Kunden in Sekunden einen schwachen erkennen. Danach geht es darum, was eine gute Webpräsenz Ihrem Betrieb konkret bringt.",
    ],
    sections: [
      {
        heading: "Webauftritt, Internetauftritt, Webpräsenz: alles dasselbe?",
        paragraphs: [
          "Im Alltag werden die Begriffe durcheinander verwendet, und meistens ist auch dasselbe gemeint. Webauftritt und Internetauftritt bezeichnen die eigene Website eines Betriebs. Webpräsenz und Online-Auftritt werden oft etwas weiter gefasst: Dazu zählen dann auch das Google-Unternehmensprofil, Einträge in Branchenverzeichnissen und die Profile in sozialen Netzwerken.",
          "Für die Praxis ist die Unterscheidung wichtiger, als sie klingt. Die Profile auf fremden Plattformen machen auf Sie aufmerksam. Die Website ist der einzige Teil Ihres Online-Auftritts, der Ihnen gehört und auf dem Sie selbst bestimmen, was ein Interessent sieht und wie er Sie erreicht. Ein professioneller Webauftritt verbindet beides: Profil und Website erzählen dasselbe, mit denselben Firmendaten und denselben Leistungen.",
        ],
      },
      {
        heading: "Was einen professionellen Webauftritt ausmacht",
        paragraphs: [
          "Professionell heißt nicht teuer und nicht verspielt. Ein professioneller Internetauftritt ist einer, auf dem ein Interessent ohne Suchen findet, was er wissen will, und ohne Hürde Kontakt aufnimmt. Woran sich das festmachen lässt:",
        ],
        bullets: [
          "Er funktioniert auf dem Handy einwandfrei, denn dort kommt der größte Teil der Besucher an",
          "Er lädt schnell, auch im Mobilfunknetz",
          "Oben steht in einem Satz, was Sie anbieten und für wen",
          "Jede Leistung hat ihren eigenen Abschnitt oder ihre eigene Seite",
          "Echte Fotos von Ihnen, Ihrem Team und Ihren Arbeiten statt Bildern aus Bilddatenbanken",
          "Telefon, WhatsApp oder Formular sind mit einem Tipp erreichbar",
          "Bewertungen und Referenzen sind sichtbar",
          "Eigene Domain, eine E-Mail-Adresse auf diese Domain, vollständiges Impressum und Datenschutzerklärung",
          "Dieselben Firmendaten wie im Google-Unternehmensprofil",
        ],
      },
      {
        heading: "Woran Kunden einen schwachen Internetauftritt erkennen",
        paragraphs: [
          "Besucher prüfen eine Website nicht bewusst. Sie haben in wenigen Sekunden ein Gefühl, ob der Betrieb dahinter seine Sache ernst nimmt, und dieses Gefühl entscheidet über den nächsten Klick. Die häufigsten Gründe, warum ein Webauftritt unprofessionell wirkt, sind fast immer dieselben:",
          "Wer mehrere dieser Punkte auf der eigenen Seite wiederfindet, muss nicht zwingend neu anfangen. Oft lässt sich der bestehende Auftritt gezielt überarbeiten, ohne dass die Platzierungen bei Google verloren gehen.",
        ],
        bullets: [
          "Die Seite ist auf dem Handy zu klein, verrutscht oder lädt lange",
          "Veraltete Angaben, etwa alte Öffnungszeiten, abgelaufene Aktionen oder ein Copyright aus vergangenen Jahren",
          "Keine Telefonnummer oder ein Kontaktformular, das tief im Menü versteckt ist",
          "Allgemeine Sätze, die auf jeden Betrieb passen würden, statt konkreter Leistungen",
          "Eine E-Mail-Adresse von einem Freemail-Anbieter statt auf die eigene Domain",
          "Fehlendes oder unvollständiges Impressum",
        ],
        link: { label: "Wie ein Relaunch abläuft, ohne Platzierungen zu verlieren", href: "/website-relaunch" },
      },
      {
        heading: "Ein professioneller Webauftritt verwandelt Interesse in Anfragen",
        paragraphs: [
          "Egal ob jemand über Google, eine Empfehlung oder Social Media auf Sie aufmerksam wird: Am Ende landet er auf Ihrer Website, und dort entscheidet sich, ob er anfragt. Eine gute Seite führt den Besucher klar zum nächsten Schritt, ob Anruf, Formular oder WhatsApp. Eine schlechte oder fehlende Seite lässt genau diese Interessenten wieder abspringen.",
        ],
      },
      {
        heading: "Er schafft Vertrauen, bevor der erste Anruf kommt",
        paragraphs: [
          "Ein professioneller Auftritt signalisiert in Sekunden, dass hinter dem Betrieb jemand steckt, der seine Sache ernst nimmt. Echte Fotos, klare Leistungen und sichtbare Bewertungen wirken stärker als jedes Versprechen. Gerade wenn Kunden zwischen mehreren Anbietern wählen, gibt dieser erste Eindruck oft den Ausschlag.",
          "Das gilt auch für Betriebe, die vor allem von Empfehlungen leben. Wer empfohlen wurde, schaut sich fast immer zuerst online an, mit wem er es zu tun hat. Ein überzeugender Internetauftritt bestätigt die Empfehlung, ein schwacher lässt Zweifel aufkommen.",
        ],
      },
      {
        heading: "Er macht Sie bei Google und KI auffindbar",
        paragraphs: [
          "Eine technisch saubere Website ist die Voraussetzung dafür, dass Google und zunehmend auch KI-Systeme wie ChatGPT oder Perplexity Ihren Betrieb verstehen und weiterempfehlen können. Mit strukturierten Daten und klaren Inhalten wird aus der Website eine Quelle, die diese Systeme zitieren, wenn jemand nach einem Anbieter wie Ihnen fragt.",
        ],
        link: { label: "Bei Google gefunden werden: woran es scheitert und was hilft", href: "/ratgeber/website-nicht-bei-google-gefunden" },
      },
      {
        heading: "Er macht Sie unabhängig von Plattformen",
        paragraphs: [
          "Wer nur auf Social Media oder Vermittlungsportale setzt, ist von deren Regeln und Provisionen abhängig. Ihre eigene Website gehört Ihnen. Sie ist der einzige Kanal, den Ihnen niemand wegnehmen oder von heute auf morgen ändern kann, und damit das stabile Fundament Ihrer Webpräsenz.",
          "Damit das wirklich stimmt, müssen Adresse und Serverplatz auf Ihren Namen laufen und nicht auf den Ihrer Agentur. Das ist der Punkt, an dem viele Betriebe später merken, dass ihnen ihre Website eben doch nicht ganz gehört.",
        ],
        link: { label: "Hosting und Domain verständlich erklärt", href: "/ratgeber/hosting-und-domain-erklaert" },
      },
      {
        heading: "Er spart Ihnen Zeit",
        paragraphs: [
          "Eine gute Website beantwortet die immer gleichen Fragen von selbst: Was bieten Sie an, für wen, wie erreicht man Sie, wann sind Sie erreichbar. Das reduziert Rückfragen und sorgt dafür, dass die Anfragen, die kommen, besser vorqualifiziert sind.",
        ],
        link: { label: "Wenn die Website da ist und trotzdem keine Anfragen kommen", href: "/website-bringt-keine-anfragen" },
      },
      {
        heading: "So kommen Sie zu einem professionellen Webauftritt",
        paragraphs: [
          "Am Anfang steht keine Designfrage, sondern eine Inhaltsfrage: Welche Leistungen sollen Anfragen bringen, wer sind Ihre Kunden, und was tippen diese Kunden bei Google ein? Erst daraus ergibt sich, welche Seiten der Auftritt braucht und was auf ihnen stehen muss.",
          "Bei Mehr Auftrag sehen Sie vorab einen kostenlosen Entwurf Ihrer neuen Website und entscheiden erst dann, ob Sie ihn umsetzen lassen. Abgestimmt wird per Telefon, WhatsApp und Link, ein Termin in Ihrem Betrieb ist dafür nicht nötig.",
        ],
        link: { label: "Kostenlosen Website-Entwurf anfragen", href: "/" },
        links: [{ label: "Wie eine Website ohne einen einzigen Termin im Betrieb entsteht", href: "/ratgeber/website-erstellen-lassen-ohne-termin" }],
      },
    ],
    faqs: [
      {
        q: "Was gehört zu einem professionellen Internetauftritt?",
        a: "Eine Website, die auf dem Handy schnell und übersichtlich ist, jede Leistung klar benennt, echte Fotos und Bewertungen zeigt und mit einem Tipp zur Kontaktaufnahme führt. Dazu eine eigene Domain mit passender E-Mail-Adresse, ein vollständiges Impressum, eine Datenschutzerklärung und dieselben Firmendaten wie im Google-Unternehmensprofil.",
      },
      {
        q: "Was ist der Unterschied zwischen Webauftritt, Internetauftritt und Webpräsenz?",
        a: "Webauftritt und Internetauftritt meinen meist die eigene Website. Webpräsenz und Online-Auftritt werden oft weiter gefasst und schließen das Google-Unternehmensprofil, Verzeichniseinträge und Social-Media-Profile mit ein. Die Website ist dabei der einzige Teil, der wirklich Ihnen gehört.",
      },
      {
        q: "Reicht nicht ein Google-Eintrag und Instagram?",
        a: "Als Ergänzung sind beide wertvoll, aber sie ersetzen keine Website. Google und Social Media machen auf Sie aufmerksam, die Website ist der Ort, an dem daraus eine Anfrage wird, und der einzige Kanal, der wirklich Ihnen gehört und nicht der Plattform.",
      },
      {
        q: "Bringt ein Webauftritt auch etwas, wenn ich vor allem von Empfehlungen lebe?",
        a: "Ja. Empfohlene Kunden prüfen Sie heute fast immer erst online. Ein professioneller Webauftritt bestätigt die Empfehlung und verhindert Zweifel. Ohne ihn geht ein Teil der empfohlenen Interessenten wieder verloren.",
      },
      {
        q: "Was unterscheidet eine professionelle von einer einfachen Website?",
        a: "Eine professionelle Website ist auf Kundengewinnung ausgelegt: schnell, für Handy und Google optimiert, mit klarer Führung zur Kontaktaufnahme, echten Inhalten und sauberer Technik. Eine einfache Seite ist oft nur ein digitaler Steckbrief, der da ist, aber wenig bewirkt.",
      },
      {
        q: "Muss ich meinen bestehenden Internetauftritt komplett neu machen lassen?",
        a: "Nicht unbedingt. Wenn Aufbau und Technik grundsätzlich stimmen, reicht oft eine gezielte Überarbeitung von Texten, Fotos und Kontaktwegen. Ein Neubau lohnt sich, wenn die Seite auf dem Handy nicht funktioniert oder technisch so alt ist, dass jede Änderung mühsam wird. Wichtig ist in beiden Fällen, dass alte Adressen sauber weitergeleitet werden.",
      },
    ],
    related: [
      { label: "Website selbst bauen oder Agentur?", href: "/ratgeber/website-selbst-oder-agentur" },
      { label: "WordPress oder individuell gebaut?", href: "/ratgeber/wordpress-oder-individuell" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "lokale-seo-google-maps",
    category: "Grundlagen",
    title: "Lokale SEO: so kommt Ihr Betrieb bei Google und auf der Karte nach oben",
    metaTitle: "Lokale SEO: bei Google & auf der Karte nach oben | Ratgeber",
    description:
      "Lokale SEO für kleine Betriebe: wie Sie in der Nähe-Suche und auf Google Maps nach oben kommen. Google-Profil, NAP-Daten, Bewertungen, lokale Inhalte.",
    datePublished: "2026-08-02",
    dateModified: "2026-09-09",
    readingTime: "7 Min.",
    intro: [
      "Wenn jemand in Ihrer Nähe nach einem Betrieb wie Ihrem sucht, entscheiden wenige Zeilen bei Google darüber, wer den Auftrag bekommt: die drei Einträge, die zusammen mit der Karte ganz oben erscheinen. Dieses sogenannte lokale Dreier-Paket bekommt mit Abstand die meisten Klicks und Anrufe. Wer dort steht, gewinnt, wer darunter landet, wird oft gar nicht mehr gesehen.",
      "Dort hinzukommen ist kein Zufall, sondern das Ergebnis von lokaler Suchmaschinenoptimierung, kurz lokale SEO. Die gute Nachricht: Die wichtigsten Hebel kann jeder Betrieb selbst in die Hand nehmen. Dieser Leitfaden zeigt sie der Reihe nach.",
    ],
    sections: [
      {
        heading: "Das Google-Unternehmensprofil ist Ihr wichtigster Hebel",
        paragraphs: [
          "Für die lokale Suche ist das Google-Unternehmensprofil noch wichtiger als die Website. Es entscheidet darüber, ob Sie im Kartenausschnitt und im Dreier-Paket auftauchen. Damit das passiert, muss es vollständig und aktiv gepflegt sein: richtige Kategorie, alle Leistungen, korrekte Öffnungszeiten, Telefonnummer, Fotos und eine aussagekräftige Beschreibung.",
          "Google bevorzugt Profile, die lebendig wirken. Wer regelmäßig Fotos hochlädt, Beiträge veröffentlicht und auf Bewertungen antwortet, sendet das Signal eines aktiven Betriebs und wird dafür mit besserer Sichtbarkeit belohnt. Ein einmal angelegtes und dann vergessenes Profil verliert dagegen mit der Zeit an Boden.",
        ],
        bullets: [
          "Die passende Hauptkategorie wählen und alle Leistungen eintragen",
          "Öffnungszeiten inklusive Feiertagen aktuell halten",
          "Regelmäßig echte Fotos vom Betrieb und der Arbeit hochladen",
          "Auf jede Bewertung antworten, freundlich und zeitnah",
        ],
      },
      {
        heading: "Einheitliche Kontaktdaten: der unterschätzte Rankingfaktor",
        paragraphs: [
          "Einer der stärksten und zugleich am häufigsten übersehenen Faktoren für lokale SEO sind einheitliche Kontaktdaten. Name, Adresse und Telefonnummer, oft mit NAP abgekürzt, müssen überall exakt gleich geschrieben sein: auf der Website, im Google-Profil und in jedem Branchenverzeichnis.",
          "Schon kleine Abweichungen wie Straße gegen Str. oder eine alte Telefonnummer verwirren Google und schwächen das Vertrauen in Ihre Daten. Wer hier für saubere Konsistenz sorgt, verschafft sich einen Vorteil, den viele Mitbewerber schlicht liegen lassen.",
        ],
      },
      {
        heading: "Bewertungen entscheiden über Ihre Position",
        paragraphs: [
          "Anzahl, Bewertung und Aktualität der Google-Rezensionen zählen zu den wichtigsten Faktoren für die lokale Platzierung. Ein Betrieb mit vielen aktuellen, guten Bewertungen erscheint weiter oben und wird gleichzeitig häufiger angeklickt, weil die Sterne sofort Vertrauen schaffen.",
          "Entscheidend ist der stetige Fluss: Lieber jeden Monat ein paar neue Bewertungen als einmal zwanzig auf einen Schlag und danach jahrelang nichts. Bitten Sie Ihre Kunden aktiv und machen Sie es ihnen mit einem direkten Link so leicht wie möglich.",
        ],
      },
      {
        heading: "Ihre Website muss den Ort kennen",
        paragraphs: [
          "Auch die Website zahlt auf die lokale Sichtbarkeit ein. Die Seite sollte klar benennen, welche Leistungen Sie an welchen Orten anbieten, statt nur allgemein von Ihrem Fach zu sprechen. Eine eigene Seite pro wichtiger Leistung und Region hilft Google, Sie der richtigen Suche zuzuordnen.",
          "Wichtig sind außerdem strukturierte Daten, mit denen Adresse, Öffnungszeiten und Leistungen maschinenlesbar hinterlegt werden. So versteht nicht nur Google, sondern auch KI-Systeme wie ChatGPT Ihren Standort korrekt und können Sie für Suchen in Ihrer Region empfehlen.",
          "All das setzt allerdings voraus, dass Ihre Seite überhaupt im Google-Verzeichnis steht. Taucht sie dort gar nicht auf, hilft die beste Ortsangabe nichts, und die Ursache liegt fast immer an einer von wenigen konkreten Stellen.",
        ],
        link: { label: "Warum eine Website bei Google nicht gefunden wird", href: "/ratgeber/website-nicht-bei-google-gefunden" },
      },
      {
        heading: "Lokale SEO ist ein Marathon, kein Sprint",
        paragraphs: [
          "Lokale Sichtbarkeit baut sich über Wochen und Monate auf und bleibt dann stabil, ohne dass jeder Besucher Geld kostet. Genau das macht sie so wertvoll: Wer sein Profil, seine Bewertungen und seine Website konsequent pflegt, steht in der eigenen Region irgendwann dauerhaft vorn und wird von Nachzüglern nur schwer eingeholt.",
        ],
        link: { label: "So läuft lokale Suchmaschinenoptimierung bei uns ab", href: "/suchmaschinenoptimierung" },
      },
    ],
    faqs: [
      {
        q: "Was ist lokale SEO einfach erklärt?",
        a: "Lokale SEO umfasst alle Maßnahmen, mit denen ein Betrieb bei Suchen mit örtlichem Bezug besser gefunden wird, etwa Elektriker in der Nähe oder Friseur Seligenstadt. Ziel ist es, im lokalen Dreier-Paket mit der Karte und in den Ergebnissen der Umgebung ganz oben zu erscheinen.",
      },
      {
        q: "Wie komme ich in das lokale Dreier-Paket bei Google?",
        a: "Die wichtigsten Hebel sind ein vollständiges, aktiv gepflegtes Google-Unternehmensprofil, einheitliche Kontaktdaten über alle Plattformen hinweg, viele aktuelle Bewertungen und eine Website, die Ihre Leistungen und Orte klar benennt. Diese Faktoren zusammen entscheiden über die Platzierung.",
      },
      {
        q: "Wie lange dauert es, bis lokale SEO wirkt?",
        a: "Erste Verbesserungen sind oft schon nach wenigen Wochen sichtbar, vor allem nach dem Optimieren des Google-Profils. Eine stabile Top-Platzierung baut sich meist über einige Monate auf. Der Aufwand lohnt sich, weil die Wirkung anschließend dauerhaft und ohne Klickkosten anhält.",
      },
    ],
    related: [
      { label: "Suchmaschinenoptimierung für kleine Betriebe", href: "/suchmaschinenoptimierung" },
      { label: "Google-Bewertungen: mehr Kunden gewinnen", href: "/ratgeber/google-bewertungen-mehr-kunden" },
      { label: "KI-Suche & Google 2026", href: "/ratgeber/ki-suche-google-2026" },
      { label: "SEO oder Google Ads?", href: "/ratgeber/seo-oder-google-ads" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "google-bewertungen-mehr-kunden",
    category: "Grundlagen",
    title: "Google-Bewertungen: warum sie über neue Kunden entscheiden und wie Sie mehr bekommen",
    metaTitle: "Google-Bewertungen: mehr Kunden gewinnen | Ratgeber",
    description:
      "Warum Google-Bewertungen über neue Kunden und Ihre Platzierung entscheiden, und wie Sie als kleiner Betrieb systematisch mehr echte Bewertungen bekommen.",
    datePublished: "2026-08-02",
    dateModified: "2026-08-25",
    readingTime: "6 Min.",
    intro: [
      "Kaum jemand ruft heute einen Betrieb an, beauftragt einen Handwerker oder geht essen, ohne vorher kurz auf die Sterne zu schauen. Google-Bewertungen sind zur wichtigsten Form der Mundpropaganda geworden, und sie wirken doppelt, denn sie überzeugen unentschlossene Interessenten und verbessern gleichzeitig Ihre Position bei Google.",
      "Trotzdem lassen viele Betriebe dieses Potenzial liegen, weil sie nicht aktiv nach Bewertungen fragen. Dabei ist genau das der Schlüssel. Dieser Leitfaden zeigt, warum Bewertungen so stark wirken und wie Sie systematisch mehr davon bekommen.",
    ],
    sections: [
      {
        heading: "Warum Bewertungen doppelt wirken",
        paragraphs: [
          "Der erste Effekt ist das Vertrauen: Ein Betrieb mit vielen guten Bewertungen wirkt sofort seriös, und die Entscheidung fällt zugunsten dessen, der die meisten überzeugenden Stimmen hat. Bei ansonsten ähnlichen Anbietern geben die Sterne oft den Ausschlag.",
          "Der zweite Effekt ist die Sichtbarkeit: Anzahl, Durchschnitt und Aktualität der Bewertungen zählen zu den wichtigsten Faktoren für die lokale Platzierung bei Google. Mehr gute Bewertungen bedeuten also nicht nur mehr Vertrauen, sondern auch, dass mehr Menschen Sie überhaupt erst sehen.",
        ],
      },
      {
        heading: "Der wichtigste Schritt: aktiv danach fragen",
        paragraphs: [
          "Die meisten zufriedenen Kunden bewerten nicht von allein, nicht aus Unzufriedenheit, sondern weil sie nicht daran denken. Verärgerte Kunden dagegen werden oft von selbst aktiv. Wer nicht aktiv nach Bewertungen fragt, bekommt deshalb häufig ein verzerrtes, zu negatives Bild.",
          "Die Lösung ist einfach: Fragen Sie jeden zufriedenen Kunden im richtigen Moment um eine kurze Bewertung, direkt nach dem erledigten Auftrag, beim Bezahlen oder kurz danach. Genau dann ist die Zufriedenheit am größten und die Bereitschaft am höchsten.",
        ],
      },
      {
        heading: "Machen Sie es dem Kunden so leicht wie möglich",
        paragraphs: [
          "Jede zusätzliche Hürde kostet Bewertungen. Niemand sucht Ihr Profil erst umständlich bei Google. Ein direkter Bewertungslink, der mit einem Klick genau zum Bewertungsfenster führt, ist deshalb der wirksamste Hebel überhaupt.",
          "Diesen Link können Sie überall einsetzen, wo Sie mit Kunden in Kontakt sind. Am besten funktioniert er dort, wo der Kunde ohnehin schon sein Handy in der Hand hat.",
        ],
        bullets: [
          "Direkten Bewertungslink per WhatsApp oder SMS nach dem Auftrag senden",
          "QR-Code auf Rechnung, Kassenbon oder am Tisch platzieren",
          "Link in die E-Mail-Signatur und die Auftragsbestätigung aufnehmen",
          "Freundlich und persönlich fragen, nicht automatisiert wirken",
        ],
      },
      {
        heading: "Auf Bewertungen antworten, auch auf kritische",
        paragraphs: [
          "Antworten zeigen, dass hinter dem Betrieb echte Menschen stehen, die ihre Kunden ernst nehmen. Bei positiven Bewertungen genügt ein kurzer, ehrlicher Dank. Wichtiger ist der Umgang mit Kritik: Eine sachliche, freundliche Antwort auf eine negative Bewertung wirkt auf mitlesende Interessenten oft überzeugender als die Kritik selbst.",
          "Google wertet das Antworten zudem als Zeichen eines aktiven Profils. Wer regelmäßig reagiert, stärkt damit indirekt auch seine Platzierung.",
        ],
      },
      {
        heading: "Echt bleiben: keine gekauften Bewertungen",
        paragraphs: [
          "Gekaufte oder gefälschte Bewertungen sind nicht nur gegen die Regeln von Google und können zur Löschung des Profils führen, sie fliegen auch schnell auf und beschädigen das Vertrauen dauerhaft. Der einzige tragfähige Weg sind echte Bewertungen von echten Kunden. Der wirkt dafür langfristig und lässt sich durch nichts ersetzen.",
        ],
        link: { label: "Warum Bewertungen im Termingeschäft besonders zählen", href: "/webseite-fuer-kosmetikstudio" },
      },
    ],
    faqs: [
      {
        q: "Wie bekomme ich mehr Google-Bewertungen?",
        a: "Fragen Sie jeden zufriedenen Kunden aktiv im richtigen Moment und machen Sie es ihm mit einem direkten Bewertungslink so leicht wie möglich, etwa per WhatsApp nach dem Auftrag oder über einen QR-Code auf der Rechnung. Regelmäßiges, freundliches Fragen ist der mit Abstand wirksamste Hebel.",
      },
      {
        q: "Beeinflussen Bewertungen wirklich mein Google-Ranking?",
        a: "Ja. Anzahl, Durchschnittsnote und Aktualität der Bewertungen gehören zu den wichtigsten Faktoren für die lokale Platzierung. Mehr aktuelle, gute Bewertungen verbessern also nicht nur das Vertrauen, sondern auch Ihre Sichtbarkeit in der Nähe-Suche.",
      },
      {
        q: "Wie soll ich auf eine schlechte Bewertung reagieren?",
        a: "Sachlich, freundlich und lösungsorientiert, ohne sich zu rechtfertigen oder emotional zu werden. Andere Interessenten lesen mit und achten mehr auf Ihre Reaktion als auf die Kritik selbst. Eine gute Antwort verwandelt eine negative Bewertung oft in einen Vertrauensbeweis.",
      },
    ],
    related: [
      { label: "Lokale Suchmaschinenoptimierung im Überblick", href: "/suchmaschinenoptimierung" },
      { label: "Lokale SEO: bei Google nach oben", href: "/ratgeber/lokale-seo-google-maps" },
      { label: "KI-Suche & Google 2026", href: "/ratgeber/ki-suche-google-2026" },
      { label: "Was bringt eine professionelle Website?", href: "/ratgeber/professionelle-website-vorteile" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "corporate-design-werbemittel",
    category: "Grundlagen",
    title: "Logo, Visitenkarte, Firmenkleidung: der Werbe-Baukasten für kleine Betriebe",
    metaTitle: "Corporate Design und Werbemittel für Betriebe | Ratgeber",
    description:
      "Warum Logo, Visitenkarten, Fahrzeugbeschriftung und Firmenkleidung zusammengehören und wie ein einheitlicher Auftritt größer wirken lässt.",
    datePublished: "2026-08-11",
    dateModified: "2026-09-09",
    readingTime: "6 Min.",
    intro: [
      "Die meisten kleinen Betriebe sammeln ihren Auftritt über die Jahre zusammen. Das Logo hat mal ein Bekannter gemacht, die Visitenkarten kamen von einer Online-Druckerei, die Beschriftung am Transporter hat der Werbetechniker vor Ort entworfen, und die Arbeitsshirts sind schlicht die, die gerade im Angebot waren.",
      "Jedes Teil für sich ist in Ordnung. Zusammen ergeben sie aber kein Bild, sondern ein Sammelsurium. Und genau das merkt ein Kunde, auch wenn er es nicht benennen kann. Ein einheitlicher Auftritt ist kein Luxus für große Firmen, er ist der günstigste Weg, größer und verlässlicher zu wirken, als man ist.",
    ],
    sections: [
      {
        heading: "Warum Einheitlichkeit wichtiger ist als Schönheit",
        paragraphs: [
          "Ein Kunde begegnet Ihrem Betrieb selten nur einmal. Er sieht den beschrifteten Transporter in der Straße, bekommt später eine Visitenkarte in die Hand, findet die Website bei Google und trifft schließlich einen Mitarbeiter im Firmenshirt. Wenn all diese Begegnungen gleich aussehen, entsteht Wiedererkennung, und Wiedererkennung erzeugt Vertrauen.",
          "Wenn dagegen jedes Element anders aussieht, andere Farben, ein anderes Logo, eine andere Schrift, dann verpuffen diese Kontakte. Der Kunde verbindet sie nicht miteinander. Deshalb ist ein durchgehend gleicher Auftritt fast immer wirksamer als ein einzelnes besonders schönes Design.",
        ],
        bullets: [
          "Immer dieselben Farben, dieselbe Schrift, dasselbe Logo",
          "Logo in verschiedenen Größen und Varianten nutzbar halten",
          "Auch Rechnungen, Angebote und E-Mail-Signaturen einbeziehen",
          "Lieber einheitlich und schlicht als bunt und uneinheitlich",
        ],
      },
      {
        heading: "Das Logo ist die Grundlage, nicht das Ziel",
        paragraphs: [
          "Viele Betriebe investieren viel Gedanken in das Logo und vergessen dann, dass es praktisch funktionieren muss. Ein Logo muss auch klein auf einer Visitenkarte lesbar sein, auf einem dunklen Shirt genauso wirken wie auf weißem Papier, und in der Stickerei einer Arbeitsjacke darf es nicht zum Farbbrei werden.",
          "Deshalb gehört zu einem brauchbaren Logo immer ein Satz an Varianten: farbig, einfarbig, hell auf dunkel und umgekehrt, dazu die Dateien in den richtigen Formaten. Wer nur eine einzige Bilddatei hat, stößt spätestens beim ersten Werbemittel an Grenzen und lässt dann notgedrungen etwas Abweichendes anfertigen.",
        ],
      },
      {
        heading: "Fahrzeug und Kleidung sind Werbung, die nichts extra kostet",
        paragraphs: [
          "Ein beschrifteter Transporter, der ohnehin jeden Tag durch die Gegend fährt, ist eine der günstigsten Werbeflächen überhaupt. Er wird gesehen, ohne dass pro Kontakt bezahlt werden muss, und er wirkt besonders im eigenen Einzugsgebiet, also genau dort, wo die Kunden herkommen.",
          "Dasselbe gilt für Firmenkleidung. Ein Team in einheitlichen Shirts oder Jacken mit Logo wirkt auf einer Baustelle oder beim Kunden zu Hause sofort professioneller als eine Gruppe in privater Kleidung. Wichtig ist bei beidem, dass die entscheidenden Angaben lesbar bleiben: Name, Leistung und eine Kontaktmöglichkeit reichen. Zu viel Text auf einem fahrenden Auto liest niemand.",
        ],
      },
      {
        heading: "Alles aus einer Hand spart Zeit und Ärger",
        paragraphs: [
          "Wer Logo, Druck, Werbetechnik und Textildruck bei verschiedenen Anbietern einkauft, wird zwangsläufig zum Projektleiter: Dateien hin und her schicken, Farben abgleichen, erklären, warum das Shirt anders aussieht als die Visitenkarte. Das kostet Zeit, die man eigentlich im Betrieb braucht.",
          "Kommt alles aus einer Hand, liegen die Vorlagen an einer Stelle und passen automatisch zusammen. Ein neues Werbemittel ist dann kein Projekt mehr, sondern eine kurze Bestellung. Genau deshalb ist es sinnvoll, den eigenen Auftritt einmal sauber aufzusetzen, statt ihn immer wieder Stück für Stück zusammenzukaufen.",
        ],
        link: { label: "Grafikdesign, Print und Textildruck aus einer Hand", href: "/grafikdesign" },
      },
    ],
    faqs: [
      {
        q: "Lohnt sich ein professionelles Logo für einen kleinen Betrieb?",
        a: "Ja, weil das Logo die Grundlage für alles andere ist: Visitenkarten, Fahrzeugbeschriftung, Arbeitskleidung und Website. Ein Logo, das in allen Größen und auf hellem wie dunklem Untergrund funktioniert, spart später bei jedem Werbemittel Zeit und verhindert, dass der Auftritt auseinanderläuft.",
      },
      {
        q: "Was bringt Firmenkleidung mit Logo wirklich?",
        a: "Zwei Dinge: Ein Team in einheitlicher Kleidung wirkt beim Kunden sofort professioneller und vertrauenswürdiger, und jedes Shirt ist gleichzeitig eine Werbefläche, die nichts extra kostet. Gerade bei Handwerk und Dienstleistungen vor Ort ist das ein spürbarer Unterschied.",
      },
      {
        q: "Warum sollte alles vom selben Anbieter kommen?",
        a: "Weil sonst Sie derjenige sind, der Dateien, Farben und Formate zwischen mehreren Dienstleistern koordiniert. Liegen Logo, Druck, Werbetechnik und Textildruck an einer Stelle, passen die Ergebnisse automatisch zusammen und ein neues Werbemittel ist nur noch eine kurze Bestellung.",
      },
    ],
    related: [
      { label: "Grafikdesign & Werbemittel", href: "/grafikdesign" },
      { label: "Was bringt eine professionelle Website?", href: "/ratgeber/professionelle-website-vorteile" },
      { label: "Werbeagentur im Rhein-Main-Gebiet finden", href: "/ratgeber/werbeagentur-rhein-main-finden" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "website-nicht-bei-google-gefunden",
    category: "Grundlagen",
    title: "Warum wird meine Website bei Google nicht gefunden?",
    metaTitle: "Website bei Google nicht gefunden? So werden Sie gefunden",
    description:
      "Ihre Website oder Homepage wird bei Google nicht gefunden? Die Kurzantwort, neun Gründe zum Selbstprüfen und Schritt für Schritt, wie Sie bei Google gefunden werden.",
    datePublished: "2026-09-08",
    dateModified: "2026-12-12",
    readingTime: "13 Min.",
    intro: [
      "Die Seite ist fertig, sie ist online, sie sieht gut aus. Sie tippen Ihre Leistung und Ihren Ort bei Google ein und finden alles Mögliche, nur sich selbst nicht.",
      "Das ist einer der häufigsten Anrufe, die wir bekommen, und in den meisten Fällen steckt kein großes Rätsel dahinter, sondern einer von wenigen konkreten Gründen. Dieser Ratgeber geht sie der Reihe nach durch, jeweils mit einer Prüfung, die Sie selbst machen können.",
    ],
    sections: [
      {
        heading: "Warum findet Google meine Homepage nicht? Die Kurzantwort",
        paragraphs: [
          "Wenn Google Ihre Homepage nicht findet, liegt es fast immer an einem von drei Fällen: Google kennt die Seite noch nicht, die Seite verbietet die Aufnahme selbst, oder sie steht zwar im Index, erscheint für Ihre Suchbegriffe aber so weit hinten, dass niemand sie sieht. Welcher Fall bei Ihnen vorliegt, sehen Sie in wenigen Minuten.",
          "Die Tabelle zeigt, woran Sie den Fall erkennen und was jeweils hilft. Die ausführliche Erklärung zu jedem Punkt folgt weiter unten.",
        ],
        tabelle: {
          kopf: ["Was Sie sehen", "Wahrscheinliche Ursache", "Was hilft"],
          zeilen: [
            ["site:ihre-adresse.de zeigt kein Ergebnis", "Google kennt die Seite nicht oder darf sie nicht aufnehmen", "noindex und robots.txt prüfen, Sitemap in der Search Console einreichen"],
            ["Die Seite ist erst wenige Wochen online", "Google hat sie noch nicht abgerufen", "In der Search Console die Indexierung beantragen, Links von bekannten Seiten setzen"],
            ["Bei Suche nach dem Firmennamen gefunden, bei der Leistung nicht", "Es fehlt eine eigene Seite zur Leistung", "Für jede wichtige Leistung eine eigene Seite mit Leistung und Ort anlegen"],
            ["Die Seite erscheint erst ab Seite drei", "Zu wenig Inhalt oder zu umkämpfter Begriff", "Spezifischer werden: Leistung plus Ort, Anlass oder Zielgruppe"],
            ["In der Karte oben erscheinen nur andere Betriebe", "Das Google-Unternehmensprofil fehlt oder ist dünn", "Profil vollständig ausfüllen und um Bewertungen bitten"],
          ],
          hinweis: "Auf dem Handy lässt sich die Tabelle waagerecht wischen.",
        },
      },
      {
        heading: "Wie wird eine Webseite bei Google gefunden?",
        paragraphs: [
          "Damit eine Seite in der Trefferliste erscheint, muss sie drei Stufen schaffen. Erst muss Google sie entdecken: Der Googlebot folgt Links von Seiten, die er schon kennt, und liest Sitemaps. Dann muss Google sie aufnehmen: Die Seite wird abgerufen, gelesen und in den Index gespeichert, sofern nichts dagegen spricht. Erst danach kann sie angezeigt werden, und zwar dann, wenn sie zu einer Suchanfrage besser passt als andere Seiten.",
          "Wird Ihre Website nicht gefunden, hakt es an einer dieser drei Stufen, und jede Stufe hat andere Ursachen. Deshalb bringt es wenig, an Texten zu feilen, solange Google die Seite noch gar nicht kennt, und umgekehrt hilft eine Sitemap nichts, wenn die Seite längst im Index steht und nur zu weit hinten erscheint.",
        ],
        bullets: [
          "Entdecken: über Links aus bekannten Seiten und über die Sitemap",
          "Aufnehmen: Abruf, Prüfung und Speicherung im Index",
          "Anzeigen: Auswahl der passendsten Seiten für die jeweilige Suche",
        ],
      },
      {
        heading: "Ist meine Seite bei Google gelistet? Die eine Prüfung zuerst",
        paragraphs: [
          "Bevor Sie irgendetwas anderes tun, klären Sie, ob Google Ihre Seite überhaupt kennt. Tippen Sie dazu in die Suche site:ihre-adresse.de, also das Wort site, einen Doppelpunkt, dann Ihre Adresse, ohne Leerzeichen dazwischen.",
          "Erscheinen Ergebnisse, kennt Google Ihre Seite. Ihr Problem ist dann nicht die Aufnahme, sondern die Platzierung, und Sie springen direkt zu den Gründen fünf bis neun. Erscheint nichts, hat Google Ihre Seite nicht im Verzeichnis, und es liegt an einem der Gründe eins bis vier. Das sind die technischen.",
          "Diese eine Abfrage spart Ihnen viel Suchen an der falschen Stelle.",
        ],
      },
      {
        heading: "1. Die Seite ist noch zu neu",
        paragraphs: [
          "Eine frisch veröffentlichte Website ist nicht sofort auffindbar. Google muss sie erst finden, abrufen und einordnen, und das geschieht nicht auf Zuruf. Bei einer neuen Adresse ohne jede Bekanntheit dauert es länger als bei einer bestehenden Seite, die nur eine neue Unterseite bekommt.",
          "Das ist der einzige Grund auf dieser Liste, bei dem Abwarten die richtige Antwort ist. Beschleunigen können Sie es, indem Sie die Seite in der Google Search Console anmelden.",
        ],
      },
      {
        heading: "2. Die Seite sagt Google aktiv, dass sie nicht aufgenommen werden soll",
        paragraphs: [
          "Das klingt absurd, ist aber der mit Abstand häufigste technische Fund. Fast jede Website wird zuerst auf einer Testadresse gebaut, und damit die Testversion nicht in der Suche landet, wird sie auf nicht aufnehmen gestellt. Wenn beim Umzug auf die echte Adresse vergessen wird, das zurückzustellen, bleibt die fertige Seite unsichtbar.",
          "So prüfen Sie es: Öffnen Sie Ihre Seite, klicken Sie mit der rechten Maustaste und wählen Sie Seitenquelltext anzeigen. Suchen Sie mit der Tastenkombination für Suchen nach dem Wort noindex. Wird es gefunden, haben Sie Ihren Grund.",
          "Ähnlich wirkt eine robots.txt, die Google den Zugriff verbietet. Rufen Sie ihre-adresse.de/robots.txt auf. Steht dort unter User-agent: * die Zeile Disallow: / allein, ist die ganze Seite für Suchmaschinen gesperrt. Bei Baukästen wie Wix oder Jimdo steckt dieselbe Sperre meist hinter einem Schalter in den Einstellungen, oft unter SEO oder Sichtbarkeit in Suchmaschinen.",
        ],
      },
      {
        heading: "3. Es gibt keine Sitemap, und die Seite ist nirgends angemeldet",
        paragraphs: [
          "Eine Sitemap ist ein Verzeichnis aller Unterseiten, das Sie Google übergeben. Ohne sie muss Google jede Seite selbst entdecken, und das dauert bei kleinen Websites ohne Verweise von außen sehr lange.",
          "So prüfen Sie es: Rufen Sie ihre-adresse.de/sitemap.xml auf. Kommt eine Liste von Adressen, ist sie da. Kommt eine Fehlermeldung, fehlt sie.",
          "Dazu gehört die Google Search Console. Sie ist kostenlos, und ohne die Search Console arbeiten Sie im Blindflug: Sie sehen weder, ob Google Probleme mit Ihrer Seite hat, noch wonach Menschen suchen, wenn sie bei Ihnen landen.",
        ],
      },
      {
        heading: "4. Die Seite besteht aus Bildern statt aus Text",
        paragraphs: [
          "Manche Baukästen und ältere Seiten liefern Überschriften und ganze Absätze als Grafik aus. Für das Auge sieht das gleich aus, für eine Suchmaschine ist die Seite dann inhaltsleer.",
          "So prüfen Sie es: Versuchen Sie, einen Absatz auf Ihrer Seite mit der Maus zu markieren. Wenn sich nichts markieren lässt, ist es ein Bild.",
        ],
      },
      {
        heading: "5. Sie suchen nach Ihrem Firmennamen und schließen daraus zu viel",
        paragraphs: [
          "Wenn Sie Ihren Firmennamen eingeben und sich finden, heißt das wenig. Nach Ihrem Namen sucht nur, wer Sie schon kennt. Neue Kunden suchen nach der Leistung und dem Ort.",
          "Suchen Sie deshalb so, wie ein Fremder suchen würde, und sehen Sie sich das ehrliche Ergebnis an.",
        ],
      },
      {
        heading: "6. Es gibt keine Seite zu dem, was gesucht wird",
        paragraphs: [
          "Das ist der wichtigste inhaltliche Grund und der, an dem die meisten Betriebe hängen.",
          "Viele Websites haben eine einzige Leistungsseite, auf der alles aufgezählt ist. Google zeigt aber nicht Betriebe an, sondern Seiten, und zwar die Seite, die am besten zur konkreten Frage passt. Wenn Ihre Leistung nur ein Stichpunkt in einer Aufzählung ist, gibt es für die Suche danach nichts Passendes bei Ihnen.",
          "Die Lösung ist unspektakulär und wirkt fast immer: für jede wichtige Leistung eine eigene Seite mit eigenem Text, eigener Überschrift und eigenen Beispielen.",
        ],
      },
      {
        heading: "7. Der Begriff ist zu umkämpft für den Anfang",
        paragraphs: [
          "Bei sehr allgemeinen Begriffen stehen bundesweite Anbieter, Verzeichnisse und Portale vorn. Dagegen kommt eine neue Betriebswebsite zunächst nicht an.",
          "Der Ausweg ist, spezifischer zu werden. Leistung plus Ort, Leistung plus Anlass, Leistung plus Zielgruppe. Diese Suchanfragen haben weniger Suchende, aber die Menschen dahinter wissen genauer, was sie wollen, und sie sind erreichbar.",
        ],
      },
      {
        heading: "8. Ihre Seite gibt es doppelt",
        paragraphs: [
          "Wenn Ihre Website unter mehreren Adressen erreichbar ist, mit www und ohne, mit http und https, dann verteilt sich alles, was sie an Ansehen aufbaut, auf mehrere Varianten statt sich zu bündeln.",
          "So prüfen Sie es: Rufen Sie Ihre Adresse einmal mit www und einmal ohne auf. Springt die eine Variante automatisch auf die andere, ist es richtig eingerichtet. Bleiben beide stehen, nicht.",
        ],
      },
      {
        heading: "9. Sie suchen im Kartenbereich, und dort zählt etwas anderes",
        paragraphs: [
          "Bei örtlichen Suchen zeigt Google oben oft einen Kartenausschnitt mit Betrieben. Wer dort erscheint, entscheidet sich nicht über die Website, sondern über das Google-Unternehmensprofil, über Bewertungen und über die Entfernung zum Suchenden.",
          "Ein gepflegtes Profil ist für viele Betriebe der schnellste Hebel überhaupt.",
        ],
        link: { label: "Wie Sie bei der lokalen Suche und in Google Maps sichtbar werden", href: "/ratgeber/lokale-seo-google-maps" },
      },
      {
        heading: "In welcher Reihenfolge Sie vorgehen",
        paragraphs: [
          "Wichtig ist die Erwartung. Sichtbarkeit bei Google baut sich über Monate auf, nicht über Tage, und sie hält dann auch. Wer Ihnen schnelle Platzierungen verspricht, verkauft Ihnen entweder etwas anderes oder etwas Riskantes.",
        ],
        bullets: [
          "Die site-Abfrage machen. Sie entscheidet, ob es ein technisches oder ein inhaltliches Problem ist",
          "Bei technischem Befund: noindex prüfen, Sitemap prüfen, Search Console einrichten",
          "Bei inhaltlichem Befund: prüfen, ob es für jede wichtige Leistung eine eigene Seite gibt",
          "Das Google-Unternehmensprofil vollständig ausfüllen und um Bewertungen bitten",
          "Erst danach über weitere Maßnahmen nachdenken",
        ],
        link: { label: "Woran Sie einen seriösen Anbieter erkennen", href: "/ratgeber/seo-agentur-erkennen" },
      },
      {
        heading: "Schritt für Schritt in der Google Search Console",
        paragraphs: [
          "Die Search Console ist das Werkzeug, mit dem Sie nicht raten müssen. Sie ist kostenlos, und so gehen Sie vor:",
        ],
        bullets: [
          "Die Website als Property anlegen und die Inhaberschaft bestätigen",
          "Unter Sitemaps die Adresse Ihrer Sitemap einreichen",
          "Oben in die Suchleiste die Adresse einer wichtigen Unterseite eingeben, das ist die URL-Prüfung",
          "Meldet die Prüfung, dass die URL nicht bei Google ist, auf Indexierung beantragen klicken",
          "Nach einigen Tagen unter Indexierung und Seiten nachsehen, welche Seiten aufgenommen sind und welche nicht, jeweils mit Grund",
        ],
      },
      {
        heading: "Bei Google gefunden werden: so geht es Schritt für Schritt",
        paragraphs: [
          "Eine neue Website wird bei Google gefunden, wenn drei Dinge zusammenkommen: Google erfährt von ihr, kann sie ohne Hindernis lesen und findet auf ihr Inhalte, die zu dem passen, was Menschen eintippen. Ein Eintragen wie in ein Telefonbuch gibt es nicht. Die Anmeldung in der Search Console kommt dem am nächsten, ersetzt aber die anderen beiden Punkte nicht.",
          "Diese Reihenfolge hat sich bewährt:",
        ],
        bullets: [
          "Search Console einrichten und die Sitemap einreichen",
          "Startseite und wichtigste Leistungsseiten über die URL-Prüfung zur Indexierung anmelden",
          "Jede Unterseite aus mindestens einer anderen Seite im Text verlinken, nicht nur aus dem Menü",
          "Für jede Leistung eine eigene Seite, mit Leistung und Ort in Überschrift und Seitentitel",
          "Das Google-Unternehmensprofil anlegen und mit der Website verknüpfen",
          "Einige Wochen später in der Search Console unter Leistung nachsehen, bei welchen Suchbegriffen die Seite schon erscheint",
        ],
      },
      {
        heading: "Warum werden Seiten nicht indexiert? Die Meldungen in der Search Console",
        paragraphs: [
          "Die Gründe im Bericht klingen technisch, sagen aber Klares. Gefunden, zurzeit nicht indexiert heißt: Google kennt die Adresse, hat die Seite aber noch nicht abgerufen. Gecrawlt, zurzeit nicht indexiert heißt: Google hat die Seite gelesen und vorerst nicht aufgenommen, meist weil sie zu wenig Eigenes bietet oder einer anderen Seite zu ähnlich ist. Durch noindex-Tag ausgeschlossen heißt: Die Seite verbietet die Aufnahme selbst, siehe Grund zwei.",
          "Ein Beispiel aus unserer eigenen Arbeit: Als wir neue Unterseiten nur über eine einzige Übersichtsseite verlinkt hatten, meldete die URL-Prüfung, die Adresse sei Google nicht bekannt, obwohl der Link sauber im Quelltext stand. Erst als jede neue Seite zusätzlich aus mehreren bestehenden Seiten verlinkt war, wurde sie zuverlässig gefunden. Eine neue Seite braucht deshalb Links aus Seiten, die Google schon kennt, nicht nur einen Eintrag in der Sitemap.",
        ],
      },
      {
        heading: "Wenn die Seite im Index steht, aber trotzdem nicht angezeigt wird",
        paragraphs: [
          "Es gibt zwei ganz verschiedene Fälle, die sich für den Betrieb gleich anfühlen. Im ersten kennt Google die Seite überhaupt nicht, sie steht nicht im Index. Im zweiten steht sie im Index, wird aber bei den Suchbegriffen, die zählen, so weit hinten angezeigt, dass sie niemand sieht.",
          "Unterscheiden lässt sich das in einer Minute. Geben Sie site: gefolgt von Ihrer Adresse in die Suche ein. Kommt kein einziges Ergebnis, ist die Seite nicht im Index, und die Punkte zwei und drei weiter oben sind Ihre Baustelle. Kommen Ergebnisse, ist die Aufnahme in Ordnung, und es geht ab Punkt sechs um Inhalte, die zu den Suchbegriffen Ihrer Kunden passen.",
          "Der dritte Fall ist neu: Ihre Seite erscheint in der normalen Trefferliste, aber nicht in der KI-Antwort, die Google oben einblendet. Das ist kein Fehler Ihrer Seite und kein Grund, etwas umzubauen. Die Auswahl dort folgt eigenen Regeln, und sie ändert sich laufend.",
        ],
        links: [
          { label: "Was sich mit der KI-Suche für Betriebe ändert", href: "/ratgeber/ki-suche-google-2026" },
          { label: "Wie Sie bei der lokalen Suche und in Google Maps sichtbar werden", href: "/ratgeber/lokale-seo-google-maps" },
        ],
      },
      {
        heading: "Wenn die Website plötzlich nicht mehr gefunden wird",
        paragraphs: [
          "War Ihre Seite früher gut zu finden und ist jetzt verschwunden, ist das ein anderer Fall als bei einer neuen Website. Meist steckt eine Änderung dahinter: ein Relaunch, bei dem alte Adressen ohne Weiterleitung weggefallen sind, ein Umzug zu einem anderen Anbieter, ein abgelaufenes Sicherheitszertifikat oder ein noindex, das bei Arbeiten an der Seite gesetzt und nicht wieder entfernt wurde.",
          "Gehen Sie so vor: zuerst die site-Abfrage, dann in der Search Console unter Indexierung und Seiten nachsehen, ob die Zahl der indexierten Seiten gefallen ist und mit welchem Grund. Unter Sicherheit und manuelle Maßnahmen sehen Sie außerdem, ob Google selbst ein Problem meldet. Erst wenn all das unauffällig ist, liegt es an der Platzierung, etwa weil Mitbewerber ihre Seiten verbessert haben.",
        ],
        link: { label: "Website-Relaunch, ohne die Platzierungen zu verlieren", href: "/website-relaunch" },
      },
      {
        heading: "Wenn Sie es nicht selbst machen wollen",
        paragraphs: [
          "Die Punkte eins bis vier kann jeder prüfen, der eine Viertelstunde Zeit hat. Ab Punkt sechs wird es Arbeit, weil dann Seiten entstehen müssen, die es vorher nicht gab.",
          "Genau das ist unsere Arbeit. Wir bauen Websites für Handwerks- und Dienstleistungsbetriebe so auf, dass für jede Leistung eine eigene Seite existiert, und kümmern uns anschließend darum, dass diese Seiten gefunden werden.",
        ],
        links: [
          { label: "Was zu unserer Suchmaschinenoptimierung gehört", href: "/suchmaschinenoptimierung" },
          { label: "Die Website wird gefunden, bringt aber keine Anfragen? Woran das liegt", href: "/website-bringt-keine-anfragen" },
        ],
      },
      {
        heading: "Wissen, woran es bei Ihnen konkret liegt",
        paragraphs: [
          "Wenn Sie erst einmal wissen wollen, woran es bei Ihnen hängt, schauen wir uns Ihre Seite an und sagen Ihnen, was wir sehen. Das ist kostenlos und unverbindlich, und wir arbeiten dabei vollständig aus der Ferne.",
        ],
        link: { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
      },
    ],
    faqs: [
      {
        q: "Wie werde ich bei Google gefunden?",
        a: "Indem Google Ihre Seite kennt, sie lesen darf und auf ihr Inhalte findet, die zu Ihren Suchbegriffen passen. Praktisch heißt das: Search Console einrichten, Sitemap einreichen, für jede Leistung eine eigene Seite mit Leistung und Ort anlegen und das Google-Unternehmensprofil pflegen.",
      },
      {
        q: "Wie prüfe ich, ob meine Seite bei Google gelistet ist?",
        a: "Geben Sie in die Google-Suche site: gefolgt von Ihrer Adresse ein, ohne Leerzeichen. Jedes Ergebnis ist eine Seite, die Google aufgenommen hat. Genauer zeigt es die URL-Prüfung in der Search Console, dort für jede einzelne Adresse mit Datum des letzten Abrufs.",
      },
      {
        q: "Wie wird eine Webseite bei Google gefunden?",
        a:
          "In drei Stufen: Google entdeckt die Seite über Links und die Sitemap, nimmt sie nach dem Abruf in den Index auf und zeigt sie bei passenden Suchanfragen an. Wird Ihre Seite nicht gefunden, hakt es an einer dieser drei Stufen.",
      },
      {
        q: "Warum findet Google meine Homepage nicht, obwohl sie online ist?",
        a:
          "Meist, weil Google sie noch nicht kennt, weil sie die Aufnahme per noindex oder robots.txt selbst verbietet oder weil sie zwar im Index steht, für Ihre Suchbegriffe aber zu weit hinten erscheint. Die site-Abfrage und die URL-Prüfung in der Search Console zeigen in wenigen Minuten, welcher Fall vorliegt.",
      },
      {
        q: "Meine Homepage wird bei Google nicht angezeigt. Was prüfe ich zuerst?",
        a: "Suchen Sie nach site: gefolgt von Ihrer Adresse, ohne Leerzeichen dazwischen. Erscheint kein Ergebnis, kennt Google die Seite nicht: dann fehlen meist Sitemap und Anmeldung in der Search Console, oder die Seite steht auf noindex. Erscheinen Ergebnisse, ist die Seite aufgenommen und wird nur für Ihre Suchbegriffe zu weit hinten angezeigt.",
      },
      {
        q: "Warum wird meine Website nicht in der KI-Antwort von Google angezeigt?",
        a: "Die KI-Antwort stellt Google aus Quellen zusammen, die es für passend hält, und diese Auswahl wechselt häufig. Sie lässt sich nicht erzwingen. Wer dort auftaucht, ist in aller Regel auch in der normalen Trefferliste vorn, deshalb bleibt die Reihenfolge dieselbe: erst gefunden werden, dann gut ranken.",
      },
      {
        q: "Wie lange dauert es, bis eine neue Seite bei Google auftaucht?",
        a: "Das schwankt stark und hängt davon ab, ob die Adresse neu ist und ob es Verweise von anderen Seiten gibt. Eine Anmeldung in der Search Console beschleunigt es spürbar.",
      },
      {
        q: "Kann ich Google zwingen, meine Seite aufzunehmen?",
        a: "Zwingen nicht, aber Sie können die Seite in der Search Console zur Prüfung anmelden. Das ist der offizielle Weg und der schnellste.",
      },
      {
        q: "Bringt es etwas, den Firmennamen überall einzutragen?",
        a: "Für die Auffindbarkeit über die Leistung kaum. Für das Kartenergebnis hilft es, wenn Name, Adresse und Telefonnummer überall identisch geschrieben sind.",
      },
      {
        q: "Meine Seite war früher gut auffindbar und ist jetzt weg. Was tun?",
        a: "Zuerst die site-Abfrage, dann die Search Console auf Meldungen prüfen. Ein plötzlicher Verlust hat oft eine technische Ursache, etwa einen Umzug, ein Zertifikat oder ein versehentliches noindex.",
      },
    ],
    related: [
      { label: "KI-Suche und Google: was sich für Betriebe ändert", href: "/ratgeber/ki-suche-google-2026" },
      { label: "Lokale Sichtbarkeit und Google Maps", href: "/ratgeber/lokale-seo-google-maps" },
      { label: "SEO oder Google Ads?", href: "/ratgeber/seo-oder-google-ads" },
      { label: "Hosting und Domain verständlich erklärt", href: "/ratgeber/hosting-und-domain-erklaert" },
      { label: "Agentur auswählen: die Checkliste", href: "/ratgeber/seo-agentur-erkennen" },
    ],
    angebot: {
      titel: "Ihre Seite taucht nicht auf, und Sie wollen wissen, warum?",
      text:
        "Wir sehen uns Ihre Website an und sagen Ihnen kostenlos, an welcher Stufe es hakt: ob Google die Seite nicht kennt, nicht aufnimmt oder nur zu weit hinten zeigt. Die Prüfung läuft vollständig aus der Ferne, Sie brauchen nur Ihre Adresse.",
      punkte: [
        "Kostenlos und unverbindlich",
        "Rückmeldung innerhalb von 24 Stunden",
        "Konkrete Punkte statt allgemeiner Tipps",
      ],
      cta: { label: "Kostenlose Prüfung anfordern", href: "/analyse/website-nicht-bei-google-gefunden" },
    },
  },

  {
    slug: "wordpress-oder-individuell",
    category: "Grundlagen",
    title: "WordPress oder individuell gebaut: was für einen kleinen Betrieb wirklich besser ist",
    metaTitle: "WordPress oder individuell gebaut? Ratgeber für Betriebe",
    description:
      "WordPress oder individuell programmiert? Wartung, Tempo, Sicherheit und eigene Änderungen ehrlich verglichen, dazu was beim Agenturwechsel zählt.",
    datePublished: "2026-10-13",
    dateModified: "2026-10-13",
    readingTime: "7 Min.",
    intro: [
      "In fast jedem Angebot für eine neue Website steckt eine Entscheidung, die selten offen besprochen wird: Wird die Seite mit WordPress gebaut oder individuell programmiert? Viele Agenturen empfehlen einfach das, womit sie immer arbeiten. Für den Betrieb, der die Seite danach jahrelang nutzt, ist die Frage aber wichtiger als die Farbe des Logos.",
      "Dieser Ratgeber vergleicht beide Wege ohne Glaubenskrieg. Es gibt Betriebe, für die WordPress genau richtig ist, und andere, die mit einer schlanken, individuell gebauten Seite besser fahren. Am Ende wissen Sie, welche Fragen Sie stellen sollten, bevor Sie unterschreiben.",
    ],
    sections: [
      {
        heading: "Was WordPress eigentlich ist",
        paragraphs: [
          "WordPress ist ein Redaktionssystem, ursprünglich für Blogs entwickelt. Heute läuft darauf ein großer Teil aller Websites weltweit. Der Kern ist kostenlos, das Aussehen kommt über ein Theme, zusätzliche Funktionen über Plugins: Kontaktformular, Galerie, Cookie-Hinweis, Suchmaschinen-Einstellungen, Terminbuchung.",
          "Genau darin liegt seine Stärke. Für fast jeden Wunsch gibt es ein fertiges Plugin, und fast jede Agentur kennt das System. Inhalte lassen sich in einer Oberfläche im Browser ändern, ohne eine Zeile Code anzufassen.",
        ],
      },
      {
        heading: "Was individuell gebaut bedeutet",
        paragraphs: [
          "Eine individuell gebaute Website wird für genau einen Betrieb programmiert. Es gibt kein Theme, das für unzählige andere Seiten gedacht war, und keinen Stapel an Erweiterungen von verschiedenen Herstellern. Moderne Werkzeuge erzeugen die Seiten vorab fertig, der Server muss sie beim Aufruf nur noch ausliefern.",
          "Der Preis dafür: Es gibt keine Oberfläche, in der jeder Laie alles verschieben kann, es sei denn, sie wird bewusst mitgebaut. Wer etwas ändern will, braucht entweder diesen Zugang oder jemanden, der es für ihn erledigt.",
        ],
      },
      {
        heading: "Der Unterschied, über den kaum jemand spricht: die Wartung",
        paragraphs: [
          "Eine WordPress-Seite ist nie fertig. Der Kern, das Theme und jedes einzelne Plugin bekommen regelmäßig Aktualisierungen, oft weil eine Sicherheitslücke geschlossen wird. Bleiben diese Updates liegen, wird die Seite angreifbar. Werden sie eingespielt, kann es passieren, dass sich zwei Plugins plötzlich nicht mehr vertragen und das Kontaktformular still aufhört zu senden.",
          "Das ist kein Argument gegen WordPress, sondern eine Rechnung, die in vielen Angeboten fehlt. Fragen Sie deshalb immer, wer die Updates einspielt, wie oft und ob danach geprüft wird, ob alles noch funktioniert.",
          "Eine individuell gebaute Seite hat deutlich weniger bewegliche Teile. Es gibt keine fremden Erweiterungen, die sich gegenseitig stören, und keine Verwaltungsoberfläche, die von außen angegriffen werden kann. Ganz ohne Pflege geht es auch hier nicht, aber der Aufwand ist planbarer.",
        ],
      },
      {
        heading: "Tempo auf dem Handy",
        paragraphs: [
          "WordPress kann schnell sein. In der Praxis sind viele WordPress-Seiten von kleinen Betrieben aber langsam, weil ein schweres Theme, ein Baukasten-Plugin für das Layout und viele weitere Erweiterungen bei jedem Aufruf mitgeladen werden. Jedes davon bringt eigenen Code mit, auch für Funktionen, die auf der Seite gar nicht genutzt werden.",
          "Eine individuell gebaute Seite startet schlank, weil nur das hineinkommt, was die Seite wirklich braucht. Für Kunden, die im Mobilfunknetz nach einem Betrieb suchen, ist das spürbar. Für Google auch, denn die Suchmaschine misst, wie schnell eine Seite nutzbar ist.",
        ],
      },
      {
        heading: "Selbst ändern oder ändern lassen",
        paragraphs: [
          "Hier hat WordPress einen echten Vorteil, und der sollte ehrlich benannt werden. Wer jede Woche neue Beiträge veröffentlicht, laufend Angebote austauscht oder selbst Bilder hochladen will, ist mit einem Redaktionssystem gut bedient.",
          "Viele Handwerks- und Dienstleistungsbetriebe ändern ihre Website aber selten. Neue Leistung, neues Foto, geänderte Öffnungszeit. Für diese Fälle ist eine kurze Nachricht an den Dienstleister oft schneller, als sich nach Monaten wieder in eine Verwaltungsoberfläche einzuloggen und das Passwort zu suchen.",
        ],
      },
      {
        heading: "Wann welcher Weg passt",
        paragraphs: [
          "Eine einfache Faustregel: Je öfter Sie selbst Inhalte ändern wollen, desto mehr spricht für WordPress. Je wichtiger Ihnen Tempo, geringe Wartung und eine Seite ohne fremde Bausteine sind, desto mehr spricht für eine individuell gebaute Lösung.",
        ],
        bullets: [
          "WordPress passt, wenn Sie regelmäßig selbst Beiträge schreiben, viele Seiten pflegen oder bestimmte Plugins zwingend brauchen",
          "WordPress passt, wenn jemand die Updates zuverlässig übernimmt und das schriftlich zugesagt ist",
          "Individuell gebaut passt, wenn die Seite vor allem Anfragen bringen soll und sich selten ändert",
          "Individuell gebaut passt, wenn Ladezeit auf dem Handy und wenig Pflegeaufwand Vorrang haben",
        ],
        link: { label: "Welche Websites wir für Betriebe bauen", href: "/" },
      },
      {
        heading: "Die WordPress-Agentur wechseln: das vorher klären",
        paragraphs: [
          "Viele Betriebe stellen die Systemfrage erst, wenn sie mit ihrer bisherigen Agentur unzufrieden sind. Dann zeigt sich, ob die Seite wirklich dem Betrieb gehört. Bevor Sie wechseln, sollten Sie die Zugänge zu Domain, Hosting und der WordPress-Verwaltung selbst in der Hand haben, und zwar als Administrator, nicht als eingeschränkter Nutzer.",
          "Ob Sie danach bei WordPress bleiben oder auf eine individuell gebaute Seite umsteigen: Entscheidend für Google ist, dass jede bisherige Adresse auf die passende neue Seite weitergeleitet wird. Dann bleiben die Rankings erhalten, die sich die alte Seite erarbeitet hat.",
        ],
        link: { label: "So läuft ein Relaunch ohne Rankingverlust", href: "/website-relaunch" },
        links: [{ label: "Wem Domain und Hosting gehören sollten", href: "/ratgeber/hosting-und-domain-erklaert" }],
      },
      {
        heading: "Erst das System klären, dann die Agentur suchen",
        paragraphs: [
          "Wer nach einer WordPress-Agentur in Alzenau, Aschaffenburg oder Hanau sucht, sucht oft eigentlich etwas anderes: jemanden, der eine gute Seite baut und sie danach nicht verwahrlosen lässt. Ob die Agentur in derselben Stadt sitzt, spielt dafür keine Rolle. Wichtiger ist, dass sie Ihnen offen sagt, warum sie ein bestimmtes System empfiehlt, und was das für Sie in ein paar Jahren bedeutet.",
          "Eine Agentur, die beide Wege kennt, kann Ihnen diese Frage ehrlich beantworten. Eine, die nur eines anbietet, wird Ihnen meist genau das empfehlen.",
        ],
      },
      {
        heading: "Unsicher, was zu Ihrem Betrieb passt?",
        paragraphs: [
          "Wenn Sie schon eine Website haben, sehen wir sie uns an und sagen Ihnen, ob sich ein Umbau lohnt und auf welchem Weg. Wenn Sie neu anfangen, zeigen wir Ihnen vorab einen kostenlosen Entwurf. Danach gibt es einen festen Preis mit benanntem Umfang.",
        ],
        link: { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
      },
    ],
    faqs: [
      {
        q: "Ist WordPress unsicher?",
        a: "Nicht grundsätzlich. Die meisten Probleme entstehen durch veraltete Plugins und Themes, deren Updates nicht eingespielt wurden. Wer die Seite regelmäßig aktualisiert und danach prüft, betreibt WordPress sicher.",
      },
      {
        q: "Kann ich von WordPress auf eine individuell gebaute Website wechseln, ohne Rankings zu verlieren?",
        a: "Ja. Wichtig ist, dass jede bisherige Adresse dauerhaft auf die passende neue Seite weitergeleitet wird und gut rankende Inhalte übernommen werden. Dann gibt Google die erarbeiteten Signale an die neue Seite weiter.",
      },
      {
        q: "Ist eine individuell gebaute Website teurer als WordPress?",
        a: "Das lässt sich nicht pauschal sagen, es hängt vom Umfang ab und davon, was die laufende Pflege kostet. Bei uns sehen Sie vorab einen kostenlosen Entwurf und bekommen danach einen festen Preis mit benanntem Umfang.",
      },
      {
        q: "Brauche ich WordPress, um bei Google gefunden zu werden?",
        a: "Nein. Google bewertet Inhalte, Ladezeit, Aufbau und Verständlichkeit einer Seite, nicht das System, mit dem sie gebaut wurde. Beide Wege können gut ranken, wenn sie sauber umgesetzt sind.",
      },
    ],
    related: [
      { label: "Baukasten, WordPress oder Agentur?", href: "/ratgeber/website-selbst-oder-agentur" },
      { label: "Hosting und Domain verständlich erklärt", href: "/ratgeber/hosting-und-domain-erklaert" },
      { label: "Website erstellen lassen ohne Termin im Betrieb", href: "/ratgeber/website-erstellen-lassen-ohne-termin" },
      { label: "Warum finde ich meine Website nicht bei Google?", href: "/ratgeber/website-nicht-bei-google-gefunden" },
    ],
  },

  {
    slug: "website-erstellen-lassen-ohne-termin",
    category: "Grundlagen",
    title: "Eine Website erstellen lassen, ohne einen einzigen Termin im Betrieb",
    metaTitle: "Website erstellen lassen ohne Termin vor Ort | Ratgeber",
    description:
      "Wie eine Agentur Ihre Website komplett aus der Ferne erstellt: was sie von Ihnen braucht, wie Fotos und Texte ankommen und woran Sie gute Arbeit erkennen.",
    datePublished: "2026-10-13",
    dateModified: "2026-10-13",
    readingTime: "6 Min.",
    intro: [
      "Wer eine Agentur sucht, um eine Website erstellen zu lassen, rechnet meist mit dem üblichen Ablauf: ein Kennenlerntermin im Betrieb, ein zweiter Termin für die Inhalte, irgendwann ein dritter für die Präsentation. Jeder davon liegt mitten im Arbeitstag, jeder wird mindestens einmal verschoben, und zwischen den Treffen passiert oft wochenlang nichts.",
      "Dieser Ratgeber zeigt, dass es diesen Ablauf für eine gute Website nicht braucht. Er erklärt, was eine Agentur wirklich von Ihnen benötigt, wie das alles ohne Besuch bei ihr ankommt und woran Sie erkennen, ob jemand aus der Ferne sauber arbeitet oder nur so tut.",
    ],
    sections: [
      {
        heading: "Warum der klassische Agenturtermin so oft hakt",
        paragraphs: [
          "Das Problem ist selten die Agentur und selten der Betrieb. Es ist der Termin selbst. Ein Inhaber, der tagsüber auf Baustellen, im Laden oder am Behandlungsstuhl steht, kann sich nicht einfach zwei Stunden freinehmen, um über Farben und Menüpunkte zu reden. Also wird der Termin auf den Abend geschoben, dann auf die nächste Woche, dann auf nach dem Urlaub.",
          "Dazu kommt ein zweiter Effekt, über den kaum jemand spricht. Was im Gespräch besprochen wurde, existiert danach nur in den Notizen der Agentur. Ob das Gesagte richtig verstanden wurde, merken Sie erst beim Entwurf, und bis dahin sind Wochen vergangen. Schriftliche Abstimmung ist an dieser Stelle nicht unpersönlicher, sondern genauer: Sie sehen schwarz auf weiß, was ankommt, und können sofort korrigieren.",
        ],
      },
      {
        heading: "Was eine Agentur tatsächlich von Ihnen braucht",
        paragraphs: [
          "Wenn man es ehrlich herunterbricht, ist die Liste kurz. Fast alles davon haben Sie bereits, nur verteilt auf Handy, Ordner und Kopf. Nichts davon muss jemand bei Ihnen abholen.",
          "Was fehlt, ist meist nicht Material, sondern Zeit, es zusammenzusuchen. Eine gute Agentur fragt deshalb gezielt nach, statt Ihnen ein langes Formular zu schicken.",
        ],
        bullets: [
          "Ihre Leistungen in Ihren eigenen Worten, so wie Sie sie einem Kunden am Telefon erklären würden",
          "Das Gebiet, in dem Sie arbeiten, und die Art von Aufträgen, die Sie gern mehr hätten",
          "Fotos echter Arbeiten, gern direkt aus der Galerie Ihres Handys",
          "Logo und Farben, falls es sie schon gibt. Falls nicht, entstehen sie mit",
          "Die Wege, auf denen Kunden Sie erreichen sollen: Telefon, WhatsApp, Formular",
        ],
      },
      {
        heading: "So entsteht die Website bei uns, ganz ohne Besuch",
        paragraphs: [
          "Bei Mehr Auftrag gibt es grundsätzlich keine Termine im Betrieb, auch nicht bei großen Projekten. Das ist keine Sparmaßnahme, sondern der Ablauf, auf den die ganze Arbeit ausgelegt ist.",
          "Der Unterschied zum klassischen Weg liegt vor allem in der Reihenfolge. Sie sehen zuerst, was entstehen würde, und entscheiden danach. Nicht umgekehrt.",
        ],
        bullets: [
          "Ein Telefonat oder Videocall zu einer Zeit, die Sie selbst wählen. Darin klären wir, was die Seite leisten soll und für wen",
          "Fotos, Logo und Stichpunkte schicken Sie per WhatsApp oder E-Mail, so wie es gerade passt",
          "Sie bekommen vorab einen Entwurf als Link, kostenlos, und schauen ihn sich in Ruhe auf dem Handy an",
          "Ihre Änderungswünsche schicken Sie als Nachricht oder Sprachnachricht, wir setzen sie direkt im Entwurf um",
          "Gefällt Ihnen die Richtung, gibt es einen festen Preis mit benanntem Umfang, danach geht die Seite online",
        ],
        link: { label: "Welche Websites wir für Betriebe bauen", href: "/" },
      },
      {
        heading: "Gute Fotos, ohne dass ein Fotograf anreist",
        paragraphs: [
          "Die häufigste Sorge bei Fernarbeit betrifft die Bilder. Dabei reicht ein aktuelles Handy fast immer aus, wenn ein paar Dinge beachtet werden. Entscheidend ist nicht die Kamera, sondern was auf dem Bild zu sehen ist.",
          "Fotografieren Sie fertige Arbeiten bei Tageslicht und quer, nicht im Kunstlicht am Abend. Zeigen Sie Vorher und Nachher aus demselben Blickwinkel, das überzeugt mehr als jedes Hochglanzbild. Nehmen Sie auch Werkzeug, Fahrzeug und Team mit auf, denn Kunden wollen sehen, wer bei ihnen vor der Tür steht. Und schicken Sie lieber viele gewöhnliche Fotos als wenige perfekte, die Auswahl übernehmen wir.",
          "Wenn ein Bild dann doch nicht reicht, sagen wir es Ihnen konkret: welches Motiv, aus welchem Winkel, zu welcher Tageszeit. Sie machen es beim nächsten Auftrag nebenbei.",
        ],
      },
      {
        heading: "Website erstellen lassen in Offenbach, ohne dass die Agentur in Offenbach sitzt",
        paragraphs: [
          "Viele Betriebe suchen nach einer Agentur in ihrer eigenen Stadt, weil sie annehmen, dass Google eine Seite nur dann vor Ort zeigt, wenn sie auch vor Ort gebaut wurde. Das stimmt nicht. Für die lokale Suche zählt, was auf Ihrer Seite und in Ihrem Google-Unternehmensprofil steht: welche Leistungen Sie anbieten, in welchen Orten Sie arbeiten und ob Ihre Angaben überall gleich lauten. Wo die Agentur ihren Schreibtisch hat, spielt dafür keine Rolle.",
          "Ein Betrieb aus Offenbach, der seine Website erstellen lässt, braucht also keinen Dienstleister um die Ecke. Er braucht jemanden, der den Markt kennt: wie dort gesucht wird, welche Mitbewerber vorne stehen und welche Stadtteile und Nachbarorte zum Einsatzgebiet gehören. Dieses Wissen lässt sich aus der Ferne genauso gut einbringen wie aus dem Nachbarhaus.",
        ],
        link: { label: "Die Regionen, deren Markt wir kennen", href: "/webdesign-standorte" },
      },
      {
        heading: "Woran Sie saubere Fernarbeit erkennen",
        paragraphs: [
          "Nicht jede Agentur, die ohne Termine arbeitet, macht das gut. Manche nutzen die Distanz, um unerreichbar zu sein. Diese Punkte trennen die beiden zuverlässig.",
          "Wenn eine Agentur bei einem dieser Punkte ausweicht, ist die Entfernung nicht das Problem, sondern die Arbeitsweise.",
        ],
        bullets: [
          "Sie sehen einen Entwurf, bevor Sie etwas unterschreiben",
          "Es gibt einen festen Ansprechpartner, der auf Nachrichten antwortet",
          "Umfang und Preis stehen schriftlich fest, bevor die Arbeit beginnt",
          "Domain und Zugänge laufen auf Ihren Namen, nicht auf den der Agentur",
          "Sie werden nach Ihrem Einsatzgebiet gefragt, nicht nur nach Ihrer Lieblingsfarbe",
        ],
        link: { label: "Wem Domain und Hosting gehören sollten", href: "/ratgeber/hosting-und-domain-erklaert" },
      },
      {
        heading: "Für wen dieser Weg nicht passt",
        paragraphs: [
          "Es gibt Inhaber, die eine Zusammenarbeit erst dann ernst nehmen, wenn sie dem Gegenüber die Hand geschüttelt haben. Das ist eine legitime Haltung. Wenn Ihnen persönliche Treffen vor Ort wichtig sind, sagen Sie es gleich, dann sind wir die Falschen, und Sie sparen sich beide Zeit.",
          "Für alle anderen gilt: Die gewonnene Zeit ist kein Nebeneffekt, sondern der eigentliche Vorteil. Sie arbeiten weiter, während Ihre Website entsteht, und schauen nur dann drauf, wenn es etwas zu entscheiden gibt.",
        ],
      },
      {
        heading: "Erst den Entwurf sehen, dann entscheiden",
        paragraphs: [
          "Der einfachste Einstieg ist ein Blick auf das, was Sie heute haben. Wir sehen uns Ihren Auftritt an, sagen Ihnen offen, was fehlt, und zeigen Ihnen auf Wunsch vorab einen kostenlosen Entwurf. Ohne Termin, ohne Verpflichtung.",
        ],
        link: { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
      },
    ],
    faqs: [
      {
        q: "Kann ich eine Website erstellen lassen, ohne die Agentur je persönlich zu treffen?",
        a: "Ja. Alles, was für eine gute Website nötig ist, lässt sich per Telefon, Videocall, WhatsApp und E-Mail klären. Bei Mehr Auftrag ist das der normale Ablauf, Termine im Betrieb gibt es grundsätzlich nicht.",
      },
      {
        q: "Wie kommen meine Fotos und Texte zur Agentur?",
        a: "Am einfachsten per WhatsApp oder E-Mail, direkt vom Handy. Texte müssen nicht fertig formuliert sein, Stichpunkte oder eine Sprachnachricht reichen. Daraus schreiben wir die Seite.",
      },
      {
        q: "Was kostet eine Website, die komplett aus der Ferne entsteht?",
        a: "Das hängt vom Umfang ab, nicht von der Entfernung. Bei uns sehen Sie vorab einen kostenlosen Entwurf. Gefällt er Ihnen, bekommen Sie einen festen Preis mit benanntem Umfang, bevor die Arbeit weitergeht.",
      },
      {
        q: "Werde ich in Offenbach gefunden, wenn die Agentur woanders sitzt?",
        a: "Ja. Google richtet sich bei lokalen Suchen nach Ihren Angaben zu Leistungen, Einsatzgebiet und Standort sowie nach Ihrem Unternehmensprofil, nicht nach dem Sitz der Agentur, die Ihre Website gebaut hat.",
      },
    ],
    related: [
      { label: "Hosting und Domain verständlich erklärt", href: "/ratgeber/hosting-und-domain-erklaert" },
      { label: "Baukasten, WordPress oder Agentur?", href: "/ratgeber/website-selbst-oder-agentur" },
      { label: "Agentur auswählen: die Checkliste", href: "/ratgeber/werbeagentur-rhein-main-finden" },
      { label: "Lokale Sichtbarkeit und Google Maps", href: "/ratgeber/lokale-seo-google-maps" },
    ],
  },

  {
    slug: "hosting-und-domain-erklaert",
    category: "Grundlagen",
    title: "Hosting und Domain verständlich erklärt",
    metaTitle: "Hosting und Domain verständlich erklärt | Mehr Auftrag",
    description:
      "Was Domain, Web Hosting und Website voneinander unterscheidet, worauf Betriebe achten sollten und warum die Frage nach dem Eigentum die wichtigste ist.",
    datePublished: "2026-09-08",
    dateModified: "2026-09-09",
    readingTime: "7 Min.",
    intro: [
      "Fast jeder Betrieb, der zum ersten Mal über eine eigene Website nachdenkt, stolpert über dieselben drei Wörter: Domain, Hosting, Website. Die drei Wörter werden im Alltag durcheinandergeworfen, obwohl sie drei verschiedene Dinge bezeichnen. Wer den Unterschied einmal verstanden hat, trifft bei Angeboten deutlich bessere Entscheidungen und merkt schneller, wenn ihm jemand etwas verkauft, das er nicht braucht.",
      "Dieser Ratgeber erklärt die drei Bausteine ohne Fachjargon und benennt am Ende die Frage, die im Verkaufsgespräch am häufigsten vergessen wird.",
    ],
    sections: [
      {
        heading: "Die drei Bausteine",
        paragraphs: [
          "Ein Vergleich, der überraschend gut trägt: stellen Sie sich Ihre Website als Ladengeschäft vor.",
          "Sie können die Adresse wechseln und die Einrichtung behalten. Sie können umziehen und die Adresse mitnehmen. Und Sie können die schönste Einrichtung der Welt haben, wenn das Gebäude ständig geschlossen ist, sieht sie niemand.",
        ],
        bullets: [
          "Die Domain ist die Adresse. Sie ist das, was Kunden eintippen, zum Beispiel ihr-betrieb.de. Eine Adresse allein ist noch kein Laden, sie sagt nur, wo etwas zu finden ist",
          "Das Web Hosting ist das Grundstück mit dem Gebäude. Es ist der Platz auf einem Rechner, der rund um die Uhr am Netz hängt und Ihre Seite ausliefert, sobald jemand die Adresse aufruft",
          "Die Website ist die Einrichtung. Texte, Bilder, Formulare, Struktur. Das, woran Ihre Kunden Sie tatsächlich messen",
        ],
      },
      {
        heading: "Was eine Domain wirklich ist",
        paragraphs: [
          "Eine Domain wird nicht gekauft, sie wird registriert und für einen Zeitraum gemietet. Sie läuft ab, wenn sie nicht verlängert wird. Genau darin liegt die häufigste Panne bei Betrieben: die Verlängerung hängt an einer alten E-Mail-Adresse, die niemand mehr abruft, und irgendwann ist die Seite offline.",
          "Zwei Dinge sind an einer Domain wichtig. Erstens die Endung: für einen Betrieb, der in Deutschland Kunden sucht, ist Punkt de weiterhin die naheliegende Wahl, weil sie hier als normal und seriös gelesen wird. Exotische Endungen fallen auf, aber selten positiv. Zweitens der Name selbst: kurz, sprechbar und ohne Sonderzeichen. Der Test ist banal und trotzdem der beste. Können Sie die Adresse am Telefon einmal sagen, ohne buchstabieren zu müssen?",
          "Eine Domain zu wechseln ist möglich, aber immer mit Aufwand verbunden, weil Google die alte Adresse kennt und die neue erst wieder einordnen muss. Es lohnt sich also, am Anfang eine Minute länger nachzudenken.",
        ],
      },
      {
        heading: "Was Web Hosting leistet",
        paragraphs: [
          "Web Hosting klingt nach Technik, entscheidet aber über Dinge, die Ihre Kunden direkt spüren.",
          "Für die Suchmaschine ist vor allem das Tempo relevant. Google misst, wie schnell eine Seite nutzbar wird, und eine langsame Seite hat es schwerer, sich gegen eine schnelle durchzusetzen.",
        ],
        bullets: [
          "Geschwindigkeit. Wie lange dauert es, bis die Seite auf einem Handy im Mobilfunknetz sichtbar ist. Wer zu lange wartet, geht zurück zu den Suchergebnissen und ruft den nächsten Betrieb an",
          "Erreichbarkeit. Wie zuverlässig läuft der Server. Ausfälle sind selten, aber sie kommen immer zum ungünstigsten Zeitpunkt",
          "Verschlüsselung. Ohne gültiges Zertifikat warnt der Browser den Besucher, bevor er überhaupt etwas gesehen hat. Das ist heute Grundausstattung und keine Zusatzleistung",
          "Standort und Datenschutz. Wo die Daten liegen, ist für einen deutschen Betrieb keine Nebensache, sobald ein Kontaktformular im Spiel ist",
        ],
        link: { label: "Wie das mit den übrigen Ranking-Faktoren zusammenspielt", href: "/ratgeber/lokale-seo-google-maps" },
      },
      {
        heading: "Was viele Betriebe unnötig mitbezahlen",
        paragraphs: [
          "Hosting-Angebote sind darauf ausgelegt, dass man mehr bucht, als man braucht. Typisch sind riesige Speichermengen, Werbeguthaben, das nie eingelöst wird, und Zusatzpakete für Funktionen, die eine moderne Website ohnehin mitbringt.",
          "Für die Website eines Handwerks- oder Dienstleistungsbetriebs gilt fast immer: der Speicherplatz ist nicht das Problem. Eine Seite mit ein paar Dutzend Unterseiten und guten Fotos braucht wenig Platz. Was zählt, ist die Auslieferungsgeschwindigkeit, ein gültiges Zertifikat, verlässliche Sicherungen und ein Ansprechpartner, der antwortet, wenn etwas klemmt.",
          "Zum Thema Preis eine bewusste Zurückhaltung: die Beträge unterscheiden sich je nach Anbieter, Laufzeit und Leistungsumfang so stark, dass jede Zahl hier in die Irre führen würde. Der sinnvolle Maßstab ist nicht, was ein Paket kostet, sondern ob Sie sagen können, wofür Sie zahlen.",
        ],
      },
      {
        heading: "Die Frage, die am häufigsten vergessen wird",
        paragraphs: [
          "Wem gehört die Domain? Das ist der Punkt, an dem es später richtig unangenehm werden kann. Wird die Domain auf den Namen der Agentur registriert und nicht auf den des Betriebs, dann gehört die Adresse der Agentur. Bei einem Wechsel steht der Betrieb vor der Wahl, entweder zu bleiben oder die Adresse aufzugeben, unter der ihn alle Kunden kennen.",
          "Dasselbe gilt für die Zugänge zum Hosting und für die Website selbst. Fragen Sie vor Vertragsabschluss diese drei Dinge ab.",
          "Drei Fragen, drei klare Antworten. Wer da ausweicht, sagt Ihnen damit schon alles.",
        ],
        bullets: [
          "Läuft die Domain auf meinen Namen als Inhaber?",
          "Bekomme ich die Zugangsdaten zu Domain und Hosting?",
          "Kann ich die Website mitnehmen, wenn wir uns trennen?",
        ],
      },
      {
        heading: "Wie wir das bei Mehr Auftrag handhaben",
        paragraphs: [
          "Wir bauen Websites so, dass sie nicht an uns hängen. Die Domain läuft auf den Betrieb, die Zugänge gehören dem Betrieb, und das Hosting läuft auf einer Infrastruktur, die Seiten weltweit verteilt ausliefert, damit sie auch auf dem Handy schnell da sind.",
          "Wir arbeiten dabei vollständig aus der Ferne, Abstimmungen laufen per Telefon und Videotermin, und das funktioniert für Betriebe in ganz Deutschland genauso gut wie für die vor unserer Haustür.",
        ],
        link: { label: "Was wir für Betriebe bauen", href: "/" },
      },
      {
        heading: "Unsicher, wie Ihre Seite technisch dasteht?",
        paragraphs: [
          "Wenn Sie nicht wissen, was bei Ihrer bestehenden Seite unter der Oberfläche läuft, sehen wir uns das an und sagen Ihnen, was wirklich dahintersteckt. Das ist der einfachste Einstieg, kostenlos und unverbindlich.",
        ],
        link: { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
      },
    ],
    faqs: [
      {
        q: "Brauche ich Domain und Hosting getrennt?",
        a: "Sie können beides beim selben Anbieter haben oder getrennt halten. Getrennt zu bleiben hat den Vorteil, dass ein Wechsel des einen den anderen nicht berührt.",
      },
      {
        q: "Was passiert, wenn ich das Hosting wechsle?",
        a: "Die Website zieht um, die Domain zeigt danach auf den neuen Ort. Für Besucher ändert sich nichts, solange der Umzug sauber gemacht wird. Für Google ebenfalls nicht, weil die Adresse gleich bleibt.",
      },
      {
        q: "Verliere ich meine Rankings, wenn die Seite kurz offline ist?",
        a: "Bei kurzen Ausfällen normalerweise nicht. Bei wiederholten oder längeren Ausfällen schon, weil Google die Seite dann seltener als verlässlich einstuft.",
      },
      {
        q: "Brauche ich für E-Mail dasselbe Hosting?",
        a: "Nein. Postfächer können bei einem anderen Anbieter liegen als die Website. Wichtig ist nur, dass die Einträge im Domain-Verwaltungsbereich zusammenpassen.",
      },
    ],
    related: [
      { label: "Website selbst bauen oder Agentur?", href: "/ratgeber/website-selbst-oder-agentur" },
      { label: "Was bringt eine professionelle Website?", href: "/ratgeber/professionelle-website-vorteile" },
      { label: "Warum finde ich meine Website nicht bei Google?", href: "/ratgeber/website-nicht-bei-google-gefunden" },
      { label: "Lokale Sichtbarkeit und Google Maps", href: "/ratgeber/lokale-seo-google-maps" },
    ],
  },


  // ─────────────────────────────────────────────────────────────────────────
  // REGIONAL
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "werbeagentur-rhein-main-finden",
    category: "Regional",
    title: "Agentur auswählen: die Checkliste für kleine Betriebe",
    metaTitle: "Agentur auswählen: Checkliste für kleine Betriebe | Ratgeber",
    description:
      "Woran Sie eine gute Werbe-, Web- oder SEO-Agentur erkennen: welche Fragen Sie stellen, welche Antworten warnen und was im Angebot stehen muss.",
    datePublished: "2026-08-02",
    dateModified: "2026-10-13",
    readingTime: "6 Min.",
    intro: [
      "Das Rhein-Main-Gebiet rund um Frankfurt, Offenbach und Hanau hat viele Agenturen, von der großen Full-Service-Agentur bis zum Ein-Mann-Freelancer. Für einen kleinen oder mittleren Betrieb ist die Auswahl deshalb gar nicht so einfach. Groß ist nicht automatisch gut, und günstig nicht automatisch schlecht.",
      "Diese Checkliste hilft Ihnen, eine Agentur zu finden, die wirklich zu Ihrem Betrieb passt und Sie weiterbringt.",
    ],
    sections: [
      {
        heading: "Versteht die Agentur kleine Betriebe?",
        paragraphs: [
          "Große Agenturen sind oft auf Konzernkunden ausgerichtet, mit entsprechenden Preisen und langen Abstimmungswegen. Für einen Handwerksbetrieb, ein Restaurant oder eine Praxis ist häufig eine Agentur besser, die genau diese Zielgruppe kennt und weiß, wie man mit überschaubarem Budget echte Anfragen erzeugt.",
          "Fragen Sie nach Referenzen aus Ihrer Branche oder von ähnlich großen Betrieben. Wer schon für vergleichbare Kunden gearbeitet hat, versteht Ihre Situation schneller.",
          "Ein weiterer Prüfstein ist der Ablauf. Eine Agentur, die kleine Betriebe kennt, weiß, dass ein Inhaber tagsüber keine Zeit für lange Besprechungen hat, und richtet die Abstimmung danach aus: kurze Telefonate, Nachrichten, ein Entwurf zum Anschauen am Handy, statt einer Kette von Terminen.",
        ],
        link: { label: "Wie eine Website ohne einen einzigen Termin im Betrieb entsteht", href: "/ratgeber/website-erstellen-lassen-ohne-termin" },
      },
      {
        heading: "Redet die Agentur über Ergebnisse oder nur über Design?",
        paragraphs: [
          "Eine schöne Website ist kein Selbstzweck. Eine gute Agentur spricht nicht nur über Optik, sondern über das Ziel dahinter: mehr Anfragen, mehr Aufträge, bessere Sichtbarkeit bei Google. Wenn im ersten Gespräch nur von Farben und Animationen die Rede ist, aber nie von Ergebnissen, ist das ein Warnsignal.",
        ],
      },
      {
        heading: "Ist alles aus einer Hand?",
        paragraphs: [
          "Website, Google-Sichtbarkeit, Werbung, Grafik und Printmaterial hängen zusammen. Eine Agentur, die all das aus einer Hand liefert, spart Ihnen das Koordinieren mehrerer Dienstleister und sorgt dafür, dass Ihr Auftritt online wie offline dieselbe Sprache spricht, von der Website über die Google-Anzeige bis zur Visitenkarte.",
        ],
        bullets: [
          "Fragen Sie nach Referenzen aus Ihrer Branche",
          "Achten Sie darauf, ob über Ergebnisse gesprochen wird, nicht nur über Optik",
          "Klären Sie, was genau im Preis enthalten ist",
          "Prüfen Sie, ob Vertragsbindung und Kündigungsfristen fair sind",
          "Sehen Sie sich die eigene Online-Präsenz der Agentur an",
        ],
      },
      {
        heading: "Sind die Konditionen fair und transparent?",
        paragraphs: [
          "Achten Sie auf klare Preise ohne versteckte Kosten und auf faire Vertragsbedingungen. Lange Knebelverträge sind für einen kleinen Betrieb ein unnötiges Risiko. Eine Agentur, die von ihrer Arbeit überzeugt ist, braucht keine jahrelange Bindung, um Kunden zu halten.",
          "Ein einfacher, oft übersehener Test: Wie sieht die Agentur selbst online aus? Wer die eigene Website und den eigenen Google-Auftritt vernachlässigt, wird sich um Ihren kaum besser kümmern.",
        ],
        link: { label: "Fünf Projekte mit Ausgangslage, Vorgehen und Ergebnis", href: "/referenzen" },
      },
    ],
    faqs: [
      {
        q: "Muss die Agentur bei mir in der Nähe sitzen?",
        a: "Nein, Nähe ist kein Muss. Viel wichtiger ist, dass die Agentur Ihre Branche versteht und Sie zuverlässig betreut. Alles lässt sich heute problemlos aus der Ferne klären, per Telefon, Videocall und WhatsApp.",
      },
      {
        q: "Woran erkenne ich eine unseriöse Agentur?",
        a: "Warnsignale sind leere Versprechen wie Platz eins bei Google garantiert, fehlende Referenzen, unklare Preise, sehr lange Vertragsbindungen und eine Agentur, die selbst online schlecht auffindbar ist. Wer nur über Design redet und nie über messbare Ergebnisse, ist ebenfalls mit Vorsicht zu genießen.",
      },
      {
        q: "Was sollte im Angebot einer Agentur enthalten sein?",
        a: "Ein transparentes Angebot benennt klar, was geliefert wird, was es kostet und welche laufenden Kosten anfallen. Achten Sie darauf, ob Punkte wie Suchmaschinenoptimierung, Pflege und Erreichbarkeit für Rückfragen enthalten sind oder extra berechnet werden.",
      },
    ],
    related: [
      { label: "Corporate Design und Werbemittel aus einer Hand", href: "/ratgeber/corporate-design-werbemittel" },
      { label: "So arbeiten wir bei der Suchmaschinenoptimierung", href: "/suchmaschinenoptimierung" },
      { label: "Webdesign in Frankfurt & Umgebung", href: "/ratgeber/webdesign-frankfurt" },
      { label: "Google Ads Betreuung", href: "/google-ads" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "webdesign-frankfurt",
    category: "Regional",
    // Bewusst NICHT auf das Kopf-Keyword "Webdesign Frankfurt" optimiert.
    // Das bedient die Landingpage /webdesign-frankfurt (Position 3,3).
    // Dieser Artikel zielt auf informierende Suchen: worauf achten, woran erkennen.
    title: "Worauf Betriebe in einem dichten Markt bei ihrer Website achten sollten",
    metaTitle: "Website im dichten Wettbewerb: worauf achten? | Ratgeber",
    description:
      "Ladezeit, lokale Auffindbarkeit, Bilder und Google-Profil: worauf Betriebe achten müssen, wenn im selben Ort zwanzig Wettbewerber dasselbe anbieten.",
    datePublished: "2026-08-02",
    dateModified: "2026-08-25",
    readingTime: "7 Min.",
    intro: [
      "Frankfurt und das umliegende Rhein-Main-Gebiet sind wirtschaftlich stark und entsprechend hart umkämpft. Für lokale Betriebe, ob Handwerk, Gastronomie oder Dienstleistung, ist eine gute Website deshalb kein Luxus, sondern die Basis, um in diesem Umfeld sichtbar zu bleiben und neue Kunden zu gewinnen.",
      "Dieser Leitfaden erklärt, woran Sie erkennen, ob Ihre Website diese Aufgabe erfüllt, und an welchen vier Stellen sich in der Praxis entscheidet, ob sie Anfragen bringt oder nur existiert.",
    ],
    sections: [
      {
        heading: "Lokale Website heißt: in der Region gefunden werden",
        paragraphs: [
          "Für einen lokalen Betrieb ist die wichtigste Aufgabe der Website, bei Suchen mit regionalem Bezug aufzutauchen, etwa Friseur Frankfurt Bornheim oder Elektriker Offenbach. Dafür muss die Seite klar benennen, was Sie anbieten und in welchen Orten Sie tätig sind, und technisch so gebaut sein, dass Google sie versteht und der lokalen Suche zuordnet.",
          "Ein gepflegtes Google-Unternehmensprofil, das eng mit der Website verzahnt ist, verstärkt diesen Effekt zusätzlich. Beides zusammen entscheidet darüber, ob Sie in der Region vor Ihren Mitbewerbern erscheinen.",
        ],
        link: {
          label: "Konkret für Frankfurt: so bauen wir Websites für ortsansässige Betriebe",
          href: "/webdesign-frankfurt",
        },
      },
      {
        heading: "Schnell und für das Handy gemacht",
        paragraphs: [
          "Der Großteil der lokalen Suchen passiert unterwegs am Smartphone. Eine Website, die auf dem Handy langsam lädt oder unübersichtlich ist, verliert genau diese Besucher. Gutes Webdesign heißt heute zuerst: schnell und auf dem Handy einwandfrei bedienbar. Ladezeit und mobile Darstellung sind außerdem direkte Rankingfaktoren bei Google.",
        ],
      },
      {
        heading: "Design, das zur Region und zur Zielgruppe passt",
        paragraphs: [
          "Ein Auftritt, der zu einer Anwaltskanzlei im Frankfurter Bankenviertel passt, ist ein anderer als der für einen Handwerksbetrieb im Umland. Gutes Webdesign trifft den richtigen Ton für Ihre Zielgruppe: seriös, aber nahbar, professionell, aber verständlich. Wichtig sind echte Inhalte und Fotos aus Ihrem Betrieb statt austauschbarer Stockbilder, die man auf hundert anderen Seiten sieht.",
        ],
      },
      {
        heading: "Bereit für Google und KI",
        paragraphs: [
          "Modernes Webdesign denkt von Anfang an mit, wie eine Seite gefunden wird, nicht nur bei Google, sondern auch in KI-Systemen wie ChatGPT oder Perplexity, die immer häufiger konkrete Anbieter empfehlen. Strukturierte Daten, klare Inhalte und eine saubere technische Basis sorgen dafür, dass Ihr Betrieb korrekt verstanden und weiterempfohlen wird. Wer das früh berücksichtigt, hat einen Vorsprung vor Mitbewerbern, deren Seiten nur schön aussehen.",
        ],
        link: { label: "Webdesign Frankfurt: das Angebot für Betriebe in der Stadt", href: "/webdesign-frankfurt" },
      },
    ],
    // Bewusst ohne Preisfrage. Die stand fast wortgleich auch im FAQ-Schema der
    // Landingpage /webdesign-frankfurt und war die einzige echte Dublette
    // zwischen den beiden Seiten.
    faqs: [
      {
        q: "Woran erkenne ich, ob meine Website lokal überhaupt gefunden wird?",
        a: "Ein einfacher Test: Suchen Sie bei Google nach Ihrer Leistung plus Ort, etwa Elektriker Offenbach, und schauen Sie nach, ob Sie auftauchen. Genauer wird es mit der kostenlosen Google Search Console. Dort sehen Sie, zu welchen Suchbegriffen Ihre Seite angezeigt wird und auf welcher Position. Steht dort kaum etwas mit regionalem Bezug, fehlt Ihrer Seite die lokale Einordnung.",
      },
      {
        q: "Was ist wichtiger, die Website oder das Google-Unternehmensprofil?",
        a: "Beides zusammen. Das Profil ist bei lokalen Suchen meist der erste Kontaktpunkt und entscheidet, ob jemand anruft oder weiterscrollt. Die Website beantwortet danach die Fragen, die das Profil offen lässt, und macht aus Interesse eine Anfrage. Wer nur eines von beiden pflegt, verschenkt die Hälfte der Wirkung.",
      },
      {
        q: "Wie schnell muss eine Website auf dem Handy laden?",
        a: "Als Faustregel sollte der sichtbare Bereich in unter zwei Sekunden stehen. Google misst das über die Core Web Vitals, die Sie ebenfalls in der Search Console einsehen können. Bei Suchen unterwegs ist die Geduld besonders knapp, dort kostet jede zusätzliche Sekunde spürbar Besucher.",
      },
      {
        q: "Reichen Stockfotos oder braucht es eigene Bilder?",
        a: "Eigene Bilder gewinnen fast immer. Die Bilder zeigen Ihr Team, Ihre Fahrzeuge und echte Arbeiten und machen den Betrieb greifbar. Stockfotos wirken austauschbar, weil dieselben Motive auf vielen anderen Seiten stehen. Wenn Zeit oder Budget knapp sind, sind ein paar gute Handyfotos immer noch besser als eine Bildagentur.",
      },
      {
        q: "Muss die Agentur in Frankfurt sitzen, um eine lokale Website zu bauen?",
        a: "Nein. Entscheidend ist, dass die Agentur lokale Suche versteht und Ihren Markt kennt: welche Betriebsgrößen dort üblich sind, wie stark Ihr Gewerk besetzt ist und wonach Ihre Kunden tatsächlich suchen. Mehr Auftrag arbeitet ortsunabhängig und betreut Betriebe im Rhein-Main-Gebiet ebenso wie in Nordrhein-Westfalen, Sachsen und der übrigen DACH-Region. Abstimmung, Entwurf und Freigabe laufen per Telefon, WhatsApp und Videocall.",
      },
    ],
    related: [
      { label: "Webdesign Frankfurt: Angebot für Betriebe", href: "/webdesign-frankfurt" },
      { label: "Werbeagentur im Rhein-Main-Gebiet finden", href: "/ratgeber/werbeagentur-rhein-main-finden" },
      { label: "Webdesign für die DACH-Region", href: "/ratgeber/webdesign-dach-region" },
      { label: "Grafik- & Corporate Design", href: "/grafikdesign" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  {
    slug: "webdesign-dach-region",
    category: "Regional",
    title: "Webdesign für die DACH-Region: Kunden in Deutschland, Österreich und der Schweiz gewinnen",
    metaTitle: "Webdesign für die DACH-Region (DE · AT · CH) | Ratgeber",
    description:
      "Wie Betriebe mit einer Website Kunden in ganz Deutschland, Österreich und der Schweiz gewinnen: länderübergreifend gefunden werden, aus einer Hand betreut.",
    datePublished: "2026-08-02",
    dateModified: "2026-08-25",
    readingTime: "6 Min.",
    intro: [
      "Die DACH-Region, also Deutschland, Österreich und die Schweiz, ist ein zusammenhängender, deutschsprachiger Markt mit über 100 Millionen Menschen. Für viele Betriebe und Dienstleister endet die Kundschaft aber unnötig an der Landesgrenze, einfach weil der Online-Auftritt nur auf einen Ort ausgerichtet ist.",
      "Dabei lässt sich die ganze Region mit einer durchdachten Website und der richtigen Sichtbarkeit bequem erreichen, ohne Niederlassung in jedem Land. Dieser Leitfaden zeigt, worauf es dabei ankommt.",
    ],
    sections: [
      {
        heading: "Ein Markt, drei Länder: das Potenzial der DACH-Region",
        paragraphs: [
          "Deutschland, Österreich und die Schweiz teilen dieselbe Sprache und sehr ähnliche Kaufgewohnheiten. Wer digitale Leistungen oder ortsunabhängige Dienstleistungen anbietet, kann seinen Markt schlagartig vergrößern, indem er alle drei Länder anspricht statt nur die eigene Stadt.",
          "Der Schlüssel ist ein Auftritt, der klar macht: Wir betreuen Kunden in ganz DE, AT und CH. Schon diese eine Aussage öffnet Anfragen, die sonst gar nicht erst entstehen, weil Interessenten aus dem Nachbarland annehmen, Sie seien nur regional tätig.",
        ],
      },
      {
        heading: "Länderübergreifend bei Google gefunden werden",
        paragraphs: [
          "Google zeigt Ergebnisse je nach Land unterschiedlich an. Eine Website, die für die DACH-Region gefunden werden soll, benennt die bedienten Länder und Regionen klar, nutzt sauberes Deutsch für alle drei Märkte und ist technisch so aufgesetzt, dass sie in Deutschland, Österreich und der Schweiz gleichermaßen ausgespielt werden kann.",
          "Wichtig ist außerdem, kleine Unterschiede zu berücksichtigen: In der Schweiz schreibt man ss statt ß, Preise werden in Franken und Euro gedacht, und manche Begriffe unterscheiden sich. Wer das mitdenkt, wirkt in jedem Land wie ein lokaler Anbieter.",
        ],
      },
      {
        heading: "Aus der Ferne betreut, ohne Reibung",
        paragraphs: [
          "Für die Zusammenarbeit über Ländergrenzen hinweg braucht es heute kein Büro vor Ort. Website, Marketing, Grafik und laufende Betreuung lassen sich komplett aus der Ferne abwickeln, per Telefon, Video und WhatsApp. Für den Kunden fühlt es sich an, als säße die Agentur nebenan, egal ob er in Hamburg, Wien oder Zürich sitzt.",
          "Ein einziger Ansprechpartner für die ganze DACH-Region spart dabei viel Abstimmung: Alles kommt aus einer Hand, in einer Sprache, mit einem klaren Plan.",
        ],
        bullets: [
          "Ein Ansprechpartner für alle drei Länder",
          "Zusammenarbeit per Telefon, Video und WhatsApp",
          "Schweizer Schreibweise und Besonderheiten berücksichtigt",
          "Ein Auftritt, der in DE, AT und CH lokal wirkt",
        ],
      },
      {
        heading: "Vertrauen über die Grenze hinweg aufbauen",
        paragraphs: [
          "Wer in einem anderen Land anfragt, achtet besonders auf Seriosität. Ein professioneller Auftritt mit klarem Impressum, echten Referenzen aus verschiedenen Ländern und sichtbaren Bewertungen nimmt die Unsicherheit und macht aus Interessenten in Österreich oder der Schweiz genauso selbstverständlich Kunden wie im eigenen Ort.",
        ],
        link: { label: "Alle Städte, für die es eine eigene Seite gibt", href: "/webdesign-standorte" },
      },
    ],
    faqs: [
      {
        q: "Kann ich als Betrieb wirklich Kunden in Österreich und der Schweiz gewinnen?",
        a: "Ja, besonders bei digitalen Leistungen und ortsunabhängigen Dienstleistungen. Entscheidend ist ein Auftritt, der klar macht, dass Sie die ganze DACH-Region betreuen, und der in allen drei Ländern bei Google gefunden wird.",
      },
      {
        q: "Muss ich für jedes Land eine eigene Website haben?",
        a: "Meist nicht. Eine gut aufgesetzte Website kann Deutschland, Österreich und die Schweiz gemeinsam bedienen, solange die Länder klar benannt und kleine Unterschiede wie die Schweizer Schreibweise berücksichtigt werden.",
      },
      {
        q: "Wie läuft die Zusammenarbeit über die Ländergrenzen ab?",
        a: "Komplett aus der Ferne: per Telefon, Videocall und WhatsApp. Sie haben einen festen Ansprechpartner für die ganze DACH-Region, sodass alles aus einer Hand kommt, ohne Reisen oder mehrere Dienstleister.",
      },
    ],
    related: [
      { label: "Webdesign in Frankfurt & Umgebung", href: "/ratgeber/webdesign-frankfurt" },
      { label: "Werbeagentur im Rhein-Main-Gebiet finden", href: "/ratgeber/werbeagentur-rhein-main-finden" },
      { label: "Kostenlose Analyse anfordern", href: "/kostenlose-analyse" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ANFRAGEN UND TELEFON (Auftrags-Filter, seit 11.11.2026)
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "handwerker-anfragen-filtern",
    category: "Telefon",
    title: "Zu viele unpassende Anfragen? So filtern Handwerker die lohnenden Aufträge raus",
    metaTitle: "Anfragen filtern im Handwerk: lohnende Aufträge erkennen",
    description:
      "Viele Handwerker haben nicht zu wenig Anfragen, sondern zu viele falsche. So qualifizieren Sie Anfragen mit klaren Regeln, den richtigen Fragen und Grün, Gelb, Rot.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingTime: "7 Min.",
    intro: [
      "Gute Handwerksbetriebe haben selten zu wenig Anfragen. Sie haben zu viele, die nicht passen: der Kleinauftrag 60 Kilometer entfernt, der Preisvergleicher, der nur eine Zahl hören will, der Vertriebler mit dem nächsten Branchenbuch. Jeder dieser Anrufe kostet ein paar Minuten, und am Ende des Tages fehlen die Stunden für die Aufträge, die sich wirklich lohnen.",
      "Dieser Ratgeber zeigt, wie Sie Anfragen filtern, bevor Sie Zeit hineinstecken: mit klaren Regeln für Ihren Betrieb, wenigen gezielten Fragen am Telefon und einer einfachen Bewertung in Grün, Gelb und Rot.",
    ],
    angebot: {
      titel: "Anfragen automatisch bewerten lassen",
      text: "Der Auftrags-Filter von Mehr Auftrag nimmt Anrufe an, wenn Sie nicht rangehen, und bewertet jede Anfrage nach Ihren Regeln mit Grün, Gelb oder Rot samt geschätztem Auftragswert.",
      punkte: ["Ihre Handynummer bleibt", "Jede Anfrage per E-Mail und SMS", "Testen Sie die Demo am Telefon: 06182 6114054"],
      cta: { label: "KI Telefonassistent ansehen", href: "/ki-telefonassistent-handwerker" },
      telefon: true,
    },
    sections: [
      {
        heading: "Das eigentliche Problem: zu viele falsche Anfragen",
        paragraphs: [
          "Eine Umfrage des Handwerkerportals MyHammer aus dem Jahr 2020 zeigt, wie groß der Anteil unpassender Anfragen ist: Rund 40 Prozent der befragten Handwerker nehmen in der Regel weniger als zehn Prozent ihrer Kundenanfragen an. Nur knapp zehn Prozent nehmen alle Anfragen an. Die Befragten nutzen zum Teil ein Auftragsportal, der Wert gilt also nicht eins zu eins für jeden Betrieb. Die Richtung ist trotzdem klar: Der größte Teil der Anfragen wird am Ende nichts.",
          "Gleichzeitig sind die Betriebe ausgelastet. Laut ZDH-Konjunkturbericht für das dritte Quartal 2026 reichen die Auftragsbestände im Gesamthandwerk im Schnitt für 8,0 Wochen, die Kapazitäten sind zu 78 Prozent ausgelastet. Wer so arbeitet, kann sich nicht jede Anfrage einzeln anhören. Er braucht einen Weg, die lohnenden in wenigen Sekunden zu erkennen.",
        ],
        quellen: [
          { label: "Quelle: MyHammer-Umfrage 2020 bei Statista, Wie viele der gestellten Anfragen nehmen Sie an?", href: "https://de.statista.com/statistik/daten/studie/1119779/umfrage/handwerksbetriebe-annahme-von-kundenanfrage/" },
          { label: "Quelle: ZDH-Konjunkturbericht 3. Quartal 2026", href: "https://www.zdh.de/ueber-uns/fachbereich-wirtschaft-energie-umwelt/konjunkturberichte/zdh-konjunkturbericht-2/2026/" },
        ],
      },
      {
        heading: "Woran Sie eine lohnende Anfrage erkennen",
        paragraphs: [
          "Eine lohnende Anfrage ist nicht automatisch die größte. Sie ist die, die zu Ihrem Betrieb passt. Fünf Punkte entscheiden fast immer:",
        ],
        bullets: [
          "Der Einsatzort liegt in Ihrem Gebiet, die Anfahrt rechnet sich",
          "Die Arbeit gehört zu Ihren Leistungen und am besten zu Ihren Wunschaufträgen",
          "Der Umfang liegt über dem, was sich für Sie mindestens lohnt",
          "Der Zeitrahmen passt zu Ihrem Auftragsbestand",
          "Am Telefon ist jemand, der entscheiden darf: Eigentümer, Hausverwaltung, Bauleiter",
        ],
      },
      {
        heading: "Legen Sie Ihre Regeln einmal fest",
        paragraphs: [
          "Filtern funktioniert nur, wenn Sie wissen, wonach. Setzen Sie sich einmal hin und schreiben Sie auf: Wie weit fahren Sie? Ab welchem Auftragswert lohnt sich ein Termin? Welche Arbeiten machen Sie grundsätzlich nicht mehr? Welche Aufträge hätten Sie am liebsten öfter?",
          "Diese vier Antworten sind Ihr Filter. Sie helfen Ihnen am Telefon, Ihren Mitarbeitern im Büro und jedem System, das Anfragen für Sie vorsortiert. Ohne sie bleibt jede Bewertung Bauchgefühl.",
        ],
      },
      {
        heading: "Die richtigen Fragen am Telefon",
        paragraphs: [
          "Mit fünf Fragen wissen Sie nach zwei Minuten, woran Sie sind. Wichtig ist die Reihenfolge: erst was und wo, dann wie dringend, dann wer.",
        ],
        bullets: [
          "Was soll gemacht werden, und wie groß ist es ungefähr?",
          "Wo ist der Einsatzort?",
          "Bis wann muss es erledigt sein?",
          "Sind Sie Eigentümer, Mieter oder rufen Sie für eine Verwaltung an?",
          "Unter welcher Nummer erreiche ich Sie am besten?",
        ],
      },
      {
        heading: "Grün, Gelb, Rot: ein einfaches System",
        paragraphs: [
          "Sortieren Sie jede Anfrage in eine von drei Gruppen. Grün passt zu Gebiet und Leistung und hat einen lohnenden Umfang, diese Kunden rufen Sie zuerst zurück. Gelb kann passen, zum Beispiel ein kleiner Auftrag einer Hausverwaltung, hinter dem mehr stecken kann. Hier entscheidet ein kurzer Blick. Rot ist zu klein, zu weit weg oder gar kein Auftrag, etwa Werbung und Vertrieb.",
          "Rot heißt nicht unhöflich. Eine kurze Absage per SMS oder eine Empfehlung an einen Kollegen hinterlässt einen guten Eindruck und kostet Sie eine Minute statt einer Anfahrt.",
        ],
      },
      {
        heading: "Website und Formular als erster Filter",
        paragraphs: [
          "Viele unpassende Anfragen entstehen, weil auf der Website nicht steht, was Sie machen und wo. Nennen Sie Ihr Einsatzgebiet, Ihre Leistungen und gern auch, was Sie nicht anbieten. Ein Anfrageformular mit Pflichtfeldern für Ort und Art der Arbeit liefert Ihnen die wichtigsten Angaben schon vor dem ersten Gespräch.",
        ],
        link: { label: "Website für Handwerker: so wird sie zum Anfrage-Filter", href: "/website-fuer-handwerker" },
      },
      {
        heading: "Wenn Sie keine Zeit zum Sortieren haben",
        paragraphs: [
          "Das Problem: Die meisten Anrufe kommen genau dann, wenn Sie auf der Baustelle stehen. Dann bleibt keine Zeit für fünf Fragen. Ein KI Telefonassistent kann diese Arbeit übernehmen. Er nimmt an, wenn Sie nicht rangehen, stellt die Fragen nach Ihren Regeln und schickt Ihnen jede Anfrage bewertet aufs Handy.",
          "Für einzelne Gewerke haben wir die typischen Anrufe und Beispiele zusammengestellt:",
        ],
        links: [
          { label: "KI Telefonassistent für Sanitär und Heizung", href: "/ki-telefonassistent-sanitaer-heizung" },
          { label: "KI Telefonassistent für Elektriker", href: "/ki-telefonassistent-elektriker" },
          { label: "KI Telefonassistent für Dachdecker", href: "/ki-telefonassistent-dachdecker" },
          { label: "KI Telefonassistent für Maler", href: "/ki-telefonassistent-maler" },
        ],
        hinweis: {
          text: "Testen Sie Lena selbst: Spielen Sie einen Kunden und hören Sie, wie die Anfrage bewertet wird. Das Gespräch dauert höchstens zwei Minuten.",
          cta: { label: "Zur Live-Demo", href: "/ki-telefonassistent-handwerker#demo" },
        },
      },
    ],
    faqs: [
      {
        q: "Was heißt Anfragen qualifizieren im Handwerk?",
        a: "Anfragen qualifizieren heißt, vor dem ersten Termin zu prüfen, ob eine Anfrage zu Ihrem Betrieb passt: Einsatzort, Leistung, Umfang, Zeitrahmen und wer entscheidet. So stecken Sie Ihre Zeit in die Aufträge, die sich lohnen.",
      },
      {
        q: "Ist es unhöflich, Anfragen abzulehnen?",
        a: "Nein, solange Sie es freundlich und schnell tun. Eine kurze Absage oder eine Empfehlung an einen Kollegen ist für den Kunden besser als ein Rückruf, der nie kommt.",
      },
      {
        q: "Wie viele Fragen sollte ich am Telefon stellen?",
        a: "Fünf reichen fast immer: was, wo, bis wann, wer entscheidet und die Rückrufnummer. Mehr Details klären Sie beim Rückruf oder bei der Besichtigung.",
      },
      {
        q: "Kann eine KI Anfragen wirklich bewerten?",
        a: "Ja, wenn sie Ihre Regeln kennt. Der Auftrags-Filter fragt die wichtigsten Punkte ab und bewertet danach mit Grün, Gelb oder Rot und einem geschätzten Auftragswert. Die Entscheidung, wen Sie zurückrufen, bleibt bei Ihnen.",
      },
    ],
    related: [
      { label: "KI Telefonassistent für Handwerker", href: "/ki-telefonassistent-handwerker" },
      { label: "KI Telefonassistent oder Anrufbeantworter", href: "/ratgeber/ki-telefonassistent-oder-anrufbeantworter" },
      { label: "Verpasste Anrufe im Handwerk", href: "/ratgeber/verpasste-anrufe-handwerk" },
      { label: "Kunden gewinnen als Handwerksbetrieb", href: "/ratgeber/kunden-gewinnen-handwerk" },
    ],
    abschluss: {
      titel: "Sehen Sie sofort, welcher Anruf sich lohnt",
      text: "Der Auftrags-Filter bewertet jede Anfrage nach Ihren Regeln. Probieren Sie es in zwei Minuten am Telefon aus oder fragen Sie unverbindlich an.",
      cta: { label: "KI Telefonassistent ansehen", href: "/ki-telefonassistent-handwerker" },
    },
    ohneWebsiteCheck: true,
  },

  {
    slug: "ki-telefonassistent-oder-anrufbeantworter",
    category: "Telefon",
    title: "KI Telefonassistent oder Anrufbeantworter? Der ehrliche Vergleich für Handwerker",
    metaTitle: "KI Telefonassistent oder Anrufbeantworter? Vergleich",
    description:
      "Anrufbeantworter, Telefonservice, Bürokraft oder KI Telefonassistent: ein ehrlicher Vergleich für Handwerksbetriebe, mit Tabelle, Stärken und Schwächen.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingTime: "6 Min.",
    intro: [
      "Wer viel auf der Baustelle ist, kann nicht jeden Anruf selbst annehmen. Die Frage ist nur, wer es dann tut. Vier Wege gibt es: der Anrufbeantworter, ein externer Telefonservice, eine eigene Bürokraft und seit Kurzem der KI Telefonassistent.",
      "Jeder dieser Wege hat seine Berechtigung. Dieser Vergleich zeigt ehrlich, was welcher kann und für welchen Betrieb er passt. Preise lassen wir bewusst weg, weil sie je nach Anbieter und Umfang stark schwanken.",
    ],
    sections: [
      {
        heading: "Die vier Möglichkeiten im Überblick",
        paragraphs: [
          "Die Tabelle zeigt die wichtigsten Unterschiede auf einen Blick. Darunter erklären wir jede Möglichkeit einzeln.",
        ],
        tabelle: {
          kopf: ["", "Anrufbeantworter", "Telefonservice", "Bürokraft", "KI Telefonassistent"],
          zeilen: [
            ["Wer nimmt an?", "Niemand, Ansage und Aufnahme", "Externe Mitarbeiter", "Eigene Mitarbeiterin", "KI-Assistentin"],
            ["Wann erreichbar?", "Immer", "Zu vereinbarten Zeiten", "Zu Bürozeiten", "Immer"],
            ["Fragt gezielt nach?", "Nein", "Ja, nach Vorgabe", "Ja", "Ja, nach Ihren Regeln"],
            ["Kennt Ihren Betrieb?", "Nein", "Teilweise", "Sehr gut", "So gut wie eingerichtet"],
            ["Bewertet Anfragen?", "Nein", "Selten", "Ja, aus Erfahrung", "Je nach Anbieter, beim Auftrags-Filter Grün, Gelb, Rot"],
            ["Aufwand für Sie", "Jede Nachricht abhören", "Notizen lesen und nachfragen", "Einarbeitung und Führung", "Einmal einrichten, dann lesen"],
            ["Persönliche Note", "Keine", "Freundlich, aber fremd", "Am stärksten", "Freundlich, als KI erkennbar"],
          ],
          hinweis: "Stand November 2026. Die Angaben beschreiben typische Lösungen, einzelne Anbieter können abweichen.",
        },
      },
      {
        heading: "Anrufbeantworter und Mailbox",
        paragraphs: [
          "Der Anrufbeantworter ist immer da und kostet kaum Aufwand. Das ist seine Stärke. Seine Schwäche: Er fragt nichts. Anrufer sprechen frei drauflos oder legen gleich auf. Sie hören jede Nachricht einzeln ab und wissen erst beim Rückruf, ob sich der Anruf lohnt.",
          "Gut geeignet ist er für Betriebe mit wenigen Anrufen, die abends ohnehin in Ruhe zurückrufen.",
        ],
      },
      {
        heading: "Externer Telefonservice",
        paragraphs: [
          "Bei einem Telefonservice nehmen Menschen Ihre Anrufe an, meist zu vereinbarten Zeiten. Anrufer sprechen mit einer echten Person, das schafft Vertrauen. Allerdings kennen die Mitarbeiter Ihr Gewerk nur aus der Einweisung. Rückfragen zu Technik oder Umfang landen dann doch bei Ihnen.",
          "Gut geeignet ist ein Telefonservice für Betriebe, die viele allgemeine Anrufe haben und Wert auf eine menschliche Stimme legen.",
        ],
        link: { label: "Telefonservice für Handwerker: Büroservice, Mailbox oder KI im Vergleich", href: "/telefonservice-handwerker" },
      },
      {
        heading: "Eigene Bürokraft",
        paragraphs: [
          "Eine gute Bürokraft ist durch nichts zu ersetzen. Sie kennt Ihre Kunden, Ihre Preise und Ihre Baustellen. Sie kann Termine planen, Angebote vorbereiten und schwierige Gespräche führen. Dafür braucht sie Einarbeitung, und sie ist an Bürozeiten gebunden. Für viele kleine Betriebe mit wenigen Mitarbeitern lohnt sich eine Stelle nur fürs Telefon nicht.",
          "Gut geeignet ist sie für Betriebe, die genug Arbeit im Büro haben, um eine Stelle auszulasten.",
        ],
      },
      {
        heading: "KI Telefonassistent",
        paragraphs: [
          "Ein KI Telefonassistent nimmt Anrufe an, wenn Sie nicht rangehen, rund um die Uhr. Er fragt gezielt nach Anliegen, Ort und Dringlichkeit und schickt Ihnen eine Zusammenfassung. Laut Bitkom-Studie 2025 setzen bisher erst 4 Prozent der Handwerksbetriebe Künstliche Intelligenz ein, die Technik ist für die meisten also neu.",
          "Ehrlich gesagt: Eine KI ersetzt keine erfahrene Bürokraft bei komplizierten Gesprächen, Beschwerden oder Verhandlungen. Sie muss sich laut europäischer KI-Verordnung als KI zu erkennen geben, und manche Anrufer möchten lieber mit einem Menschen sprechen. Ihre Stärke liegt woanders: Sie ist immer da, fragt immer dieselben wichtigen Punkte ab und kann, wie der Auftrags-Filter, jede Anfrage nach Ihren Regeln bewerten.",
        ],
        quellen: [
          { label: "Quelle: Bitkom, Digitalisierung des Handwerks 2025", href: "https://www.bitkom.org/Presse/Presseinformation/Handwerk-Azubis-Betriebe-Digitalisierung" },
        ],
        link: { label: "KI Telefonassistent für Handwerker: so funktioniert der Auftrags-Filter", href: "/ki-telefonassistent-handwerker" },
      },
      {
        heading: "Welche Lösung passt zu Ihrem Betrieb?",
        paragraphs: [
          "Wenige Anrufe und abends Zeit: Der Anrufbeantworter reicht. Viel Büroarbeit neben dem Telefon: Eine Bürokraft lohnt sich. Viele allgemeine Anrufe und Wunsch nach menschlicher Stimme: Ein Telefonservice ist eine Option. Viel unterwegs, genug Anfragen und zu wenig Zeit, um sie zu sortieren: Dann bringt ein KI Telefonassistent mit Bewertung den größten Unterschied.",
          "Die Wege schließen sich nicht aus. Viele Betriebe kombinieren eine Bürokraft am Vormittag mit einem KI Telefonassistenten für die Zeit, in der niemand im Büro ist.",
        ],
        links: [
          { label: "Zu viele unpassende Anfragen? So filtern Handwerker", href: "/ratgeber/handwerker-anfragen-filtern" },
          { label: "Verpasste Anrufe im Handwerk: was sie kosten", href: "/ratgeber/verpasste-anrufe-handwerk" },
        ],
        hinweis: {
          text: "Hören Sie selbst, wie ein KI Telefonassistent klingt: Rufen Sie Lena unter 06182 6114054 an oder testen Sie sie im Browser.",
          cta: { label: "Zur Live-Demo", href: "/ki-telefonassistent-handwerker#demo" },
        },
      },
    ],
    faqs: [
      {
        q: "Ist ein KI Telefonassistent besser als ein Anrufbeantworter?",
        a: "Für Betriebe, die viel unterwegs sind und viele Anrufe bekommen, meist ja. Der Anrufbeantworter nimmt nur auf, der KI Telefonassistent fragt gezielt nach und schickt Ihnen eine Zusammenfassung. Bei wenigen Anrufen reicht ein Anrufbeantworter aus.",
      },
      {
        q: "Merken Anrufer, dass sie mit einer KI sprechen?",
        a: "Sie sollen es merken. Nach der europäischen KI-Verordnung muss sich ein KI-System am Telefon als solches zu erkennen geben. Der Auftrags-Filter stellt sich deshalb gleich zu Beginn als virtuelle Assistentin vor.",
      },
      {
        q: "Kann ein KI Telefonassistent eine Bürokraft ersetzen?",
        a: "Nein. Er kann die Anrufannahme übernehmen, wenn niemand rangeht. Termine planen, Angebote schreiben und schwierige Gespräche führen bleibt Aufgabe von Menschen.",
      },
      {
        q: "Was kostet ein KI Telefonassistent?",
        a: "Das hängt stark vom Anbieter und vom Umfang ab. Die Konditionen für den Auftrags-Filter besprechen wir mit Ihnen in einem kurzen Gespräch.",
      },
    ],
    related: [
      { label: "KI Telefonassistent für Handwerker", href: "/ki-telefonassistent-handwerker" },
      { label: "So funktioniert der Auftrags-Filter", href: "/auftrags-filter" },
      { label: "Anfragen filtern im Handwerk", href: "/ratgeber/handwerker-anfragen-filtern" },
      { label: "Verpasste Anrufe im Handwerk", href: "/ratgeber/verpasste-anrufe-handwerk" },
    ],
    abschluss: {
      titel: "Testen Sie den KI Telefonassistenten selbst",
      text: "Zwei Minuten reichen: Spielen Sie einen Kunden und hören Sie, wie Lena Ihre Anfrage bewertet.",
      cta: { label: "Zur Live-Demo", href: "/ki-telefonassistent-handwerker#demo" },
    },
    ohneWebsiteCheck: true,
  },

  {
    slug: "verpasste-anrufe-handwerk",
    category: "Telefon",
    title: "Verpasste Anrufe im Handwerk: was sie wirklich kosten und was hilft",
    metaTitle: "Verpasste Anrufe im Handwerk: Kosten und Lösungen",
    description:
      "Was verpasste und unpassende Anrufe einen Handwerksbetrieb kosten, mit Quellen und einer Rechnung zum Selbermachen. Plus fünf Wege, die wirklich helfen.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingTime: "6 Min.",
    intro: [
      "Auf dem Dach, unter dem Waschbecken, mit der Flex in der Hand: Im Handwerk klingelt das Telefon fast immer im falschen Moment. Ein Teil der Anrufer probiert es später noch einmal. Ein anderer Teil ruft beim nächsten Betrieb an.",
      "Dazu kommt eine zweite, oft übersehene Rechnung: die Zeit, die unpassende Anrufe kosten. Dieser Ratgeber zeigt beide Seiten, mit belegten Zahlen und einer Rechnung, die Sie mit Ihren eigenen Werten machen können.",
    ],
    sections: [
      {
        heading: "Warum Handwerker so oft nicht rangehen",
        paragraphs: [
          "Weil sie arbeiten. Laut ZDH-Konjunkturbericht für das dritte Quartal 2026 sind die Kapazitäten im Handwerk zu 78 Prozent ausgelastet, die Aufträge reichen im Schnitt für 8,0 Wochen. Wer so ausgelastet ist, kann nicht bei jedem Klingeln die Arbeit unterbrechen. In kleinen Betrieben ohne eigenes Büro geht dann schlicht niemand ran.",
          "Das betrifft nicht nur das Handwerk. In einer Studie des Beratungsunternehmens Matelso unter 100 Unternehmen aus Bau, Maschinenbau, IT und Kfz wurde fast jede vierte telefonische Anfrage, 23 Prozent, überhaupt nicht angenommen.",
        ],
        quellen: [
          { label: "Quelle: ZDH-Konjunkturbericht 3. Quartal 2026", href: "https://www.zdh.de/ueber-uns/fachbereich-wirtschaft-energie-umwelt/konjunkturberichte/zdh-konjunkturbericht-2/2026/" },
          { label: "Quelle: Deutsche Handwerks Zeitung über die Matelso-Studie, Oktober 2024", href: "https://www.deutsche-handwerks-zeitung.de/kundenanfragen-schneller-beantwortet-349790/" },
        ],
      },
      {
        heading: "Was ein verpasster Anruf kostet: Ihre eigene Rechnung",
        paragraphs: [
          "Eine allgemeingültige Zahl gibt es nicht, dafür sind Gewerke und Betriebe zu verschieden. Sie können die Rechnung aber mit drei eigenen Werten machen: Wie viele Anrufe verpassen Sie pro Woche? Wie viele davon wären ein passender Auftrag gewesen? Und wie viel ist ein solcher Auftrag bei Ihnen im Schnitt wert?",
          "Ein Beispiel mit angenommenen Zahlen: Ein Betrieb verpasst fünf Anrufe pro Woche. Einer von zehn verpassten Anrufen wäre ein passender Auftrag gewesen, der Durchschnittswert liegt bei 2.000 Euro. Dann gehen rechnerisch im Schnitt 1.000 Euro Auftragswert pro Woche verloren, wenn diese Anrufer nicht noch einmal anrufen. Setzen Sie Ihre eigenen Zahlen ein, das Ergebnis ist oft überraschend.",
        ],
      },
      {
        heading: "Die zweite Rechnung: Was unpassende Anrufe kosten",
        paragraphs: [
          "Nicht jeder verpasste Anruf ist ein verlorener Auftrag. Laut einer MyHammer-Umfrage aus dem Jahr 2020 nehmen rund 40 Prozent der befragten Handwerker weniger als zehn Prozent ihrer Anfragen an. Ein großer Teil der Anrufe passt also gar nicht.",
          "Genau das macht es teuer: Um die wenigen lohnenden Anfragen zu finden, rufen Sie alle zurück. Jeder Rückruf kostet ein paar Minuten, dazu kommen Besichtigungen, aus denen nichts wird. Ein Beispiel: Wer jede Woche zehn unpassende Anfragen zurückruft und dafür je fünf Minuten braucht, verliert rund dreieinhalb Stunden im Monat, ohne einen Euro Umsatz. Besichtigungen, aus denen nichts wird, kommen noch dazu.",
        ],
        quellen: [
          { label: "Quelle: MyHammer-Umfrage 2020 bei Statista", href: "https://de.statista.com/statistik/daten/studie/1119779/umfrage/handwerksbetriebe-annahme-von-kundenanfrage/" },
        ],
      },
      {
        heading: "Fünf Wege, die wirklich helfen",
        paragraphs: [
          "Es gibt keine Lösung für alle. Diese fünf Wege haben sich in der Praxis bewährt und lassen sich kombinieren:",
        ],
        bullets: [
          "Feste Rückrufzeiten: zum Beispiel mittags und am Nachmittag, damit kein Anruf liegen bleibt",
          "Eine gute Mailbox-Ansage: Name des Betriebs, wann Sie zurückrufen und welche Angaben der Anrufer hinterlassen soll",
          "Rufumleitung bei Nichtannahme: Ihr Telefon klingelt zuerst normal, erst danach übernimmt jemand anderes",
          "Klare Website: Einsatzgebiet und Leistungen nennen, damit weniger unpassende Anrufe entstehen",
          "Anrufe bewerten lassen: Ein KI Telefonassistent nimmt an, fragt nach und zeigt Ihnen, welcher Rückruf sich lohnt",
        ],
        link: { label: "Rufumleitung einrichten: so funktioniert der Auftrags-Filter", href: "/auftrags-filter" },
      },
      {
        heading: "Erreichbar sein, ohne ständig ranzugehen",
        paragraphs: [
          "Der Auftrags-Filter verbindet die letzten beiden Wege. Gehen Sie nicht ran, übernimmt nach etwa 20 Sekunden die KI-Assistentin Lena. Sie fragt, was gemacht werden soll, wo und wie dringend, und schickt Ihnen die Anfrage per E-Mail und SMS. Jede Anfrage ist mit Grün, Gelb oder Rot bewertet und hat einen geschätzten Auftragswert. Kein Anruf geht verloren, und Sie rufen die lohnenden zuerst zurück.",
        ],
        links: [
          { label: "KI Telefonassistent für Handwerker", href: "/ki-telefonassistent-handwerker" },
          { label: "KI Telefonassistent oder Anrufbeantworter: der Vergleich", href: "/ratgeber/ki-telefonassistent-oder-anrufbeantworter" },
          { label: "Zu viele unpassende Anfragen? So filtern Handwerker", href: "/ratgeber/handwerker-anfragen-filtern" },
        ],
        hinweis: {
          text: "Rufen Sie Lena selbst an: 06182 6114054. Spielen Sie einen Kunden und hören Sie, wie Ihre Anfrage bewertet wird.",
          cta: { label: "Zur Live-Demo", href: "/ki-telefonassistent-handwerker#demo" },
        },
      },
    ],
    faqs: [
      {
        q: "Wie viele Anrufe verpassen Handwerker?",
        a: "Belastbare Zahlen nur für das Handwerk gibt es kaum. In einer Studie unter 100 Unternehmen aus Bau, Maschinenbau, IT und Kfz wurden 23 Prozent der telefonischen Anfragen gar nicht angenommen. Zählen Sie am besten eine Woche lang Ihre eigenen verpassten Anrufe, dann haben Sie Ihre echte Zahl.",
      },
      {
        q: "Rufen Kunden noch einmal an, wenn niemand rangeht?",
        a: "Manche ja, manche nicht. Gerade bei dringenden Anliegen wählen viele Anrufer einfach den nächsten Betrieb. Wie hoch der Anteil bei Ihnen ist, hängt von Gewerk, Region und Dringlichkeit ab.",
      },
      {
        q: "Lohnt sich ein Rückruf bei jedem verpassten Anruf?",
        a: "Nein. Viele Anfragen passen nicht zu Ihrem Betrieb. Wer vor dem Rückruf weiß, worum es geht und wo, spart viel Zeit. Genau dafür ist eine Bewertung wie Grün, Gelb und Rot gedacht.",
      },
      {
        q: "Was ist eine Rufumleitung bei Nichtannahme?",
        a: "Eine Funktion Ihres Mobilfunknetzes: Nehmen Sie einen Anruf nach einer bestimmten Zeit nicht an, wird er an eine andere Nummer weitergeleitet, zum Beispiel an einen Telefonservice oder einen KI Telefonassistenten. Ihre Nummer bleibt dabei gleich.",
      },
    ],
    related: [
      { label: "KI Telefonassistent für Handwerker", href: "/ki-telefonassistent-handwerker" },
      { label: "So funktioniert der Auftrags-Filter", href: "/auftrags-filter" },
      { label: "KI Telefonassistent oder Anrufbeantworter", href: "/ratgeber/ki-telefonassistent-oder-anrufbeantworter" },
      { label: "Kunden gewinnen als Handwerksbetrieb", href: "/ratgeber/kunden-gewinnen-handwerk" },
    ],
    abschluss: {
      titel: "Kein Anruf verloren, die lohnenden zuerst",
      text: "Der Auftrags-Filter nimmt an, wenn Sie nicht können, und zeigt Ihnen, welcher Rückruf sich lohnt.",
      cta: { label: "KI Telefonassistent ansehen", href: "/ki-telefonassistent-handwerker" },
    },
    ohneWebsiteCheck: true,
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getAllSlugs(): string[] {
  return ARTICLES.map((a) => a.slug);
}
