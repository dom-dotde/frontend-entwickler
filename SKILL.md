---
name: motion-design
description: Bei neuen Apps, PWAs, Websites, Dashboards und Änderungen an interaktiven Frontends proaktiv anwenden, auch ohne ausdrücklichen Animationswunsch. Ergänzt frontend-design bei Layout, Bedienung und UI-Feedback. Wählt und implementiert passende Mikrointeraktionen, Übergänge und barrierearme Alternativen. Insbesondere bei Slidern, Karussells, Kalendern, Monatswechseln, Textbereichen, Dropdowns, Formularen, Navigation, Scrollen, Tabellen, Medien, Gesten und dynamischen Daten. Auch für Motion Design, Animationen, mobile Bedienung, iPhone und UI-Reviews.
---

# Motion Design

## Aktiv in die Arbeit einbringen

Berücksichtige Bewegung bei jedem relevanten Entwurf und jeder beauftragten UI-Änderung ab der Planung. Arbeite mit frontend-design zusammen, wenn verfügbar. Übernimm dessen visuelle Richtung und vorhandene Designsysteme. Dieser Ablauf funktioniert auch eigenständig.

1. Gehe den wichtigsten Bedienweg durch. Wo muss erkennbar sein, was gedrückt wurde, woher eine Ansicht kommt, was noch läuft oder ob eine Aktion erfolgreich war?
2. Wähle gezielt die wirksamsten Rückmeldungen. Nenne kurz den erwarteten Nutzen und setze sie bei Implementierungsaufträgen direkt in den betroffenen Komponenten um, ohne auf eine Nachfrage nach Animation zu warten. Bei reinen Ideen oder Reviews liefere konkrete Empfehlungen mit Auslöser, Verhalten und Dauer. Respektiere Vorgaben zu statischem Design und den vereinbarten Umfang.
3. Verwende gemeinsame Zeitwerte, Kurven und Komponenten. Gib einer charakteristischen Interaktion Vorrang. Streiche Effekte, die nur Aufmerksamkeit binden. Vermeide konkurrierende Bewegungen, künstliche Wartezeiten und dauerndes Pulsieren.
4. Prüfe das Ergebnis im echten Ablauf und verbessere es. Berichte knapp über den Nutzen, die durchgeführten Tests und offene Geräteprüfungen.

## Systematischer Rundgang

Gehe bei einer neuen Website oder einer umfassenden Überarbeitung alle vorhandenen Ansichten von Kopfzeile bis Fußzeile durch, einschließlich mobiler Varianten, versteckter Bereiche und Systemzustände. Bei Einzeländerungen prüfe die betroffene Komponente und ihre Auswirkungen auf Nachbarn. Wende den folgenden Katalog aktiv an, auch wenn der Auftrag nur „Kalender bauen“, „Filter ergänzen“ oder „Website verbessern“ lautet. Ergänze passende Interaktionen direkt. Erfinde keine Funktionen allein für Animationen.

Erfasse pro Element Auslöser, Ausgangs- und Zielzustand, Rückweg, Unterbrechung und bewegungsarme Alternative. Entscheide zwischen direkter Fingerführung, kurzer Rückmeldung, räumlichem Übergang oder bewusst ruhigem Zustand. Bei unbekannten Komponenten leite das Muster aus der Aufgabe ab. Folgebewegungen dürfen die Eingabe niemals verzögern. Nutze eine gemeinsame Zeitachse für zusammengehörige Änderungen. Bei schnellen Aktionen gewinnt der letzte gültige Zustand.

## Auswahl nach Aufgabe

| Situation | Bevorzugte Umsetzung | Richtwert |
| --- | --- | --- |
| Taste drücken | Press Scale bis ca. 0,98, sanft zurückfedern, Trefferfläche stabil halten | 80–120 ms drücken, 150–220 ms lösen |
| Schalter und Tabs | Toggle Squash oder gleitende Auswahlfläche, auch bei ungleichen Breiten | 180–260 ms |
| Menü und mobile Dialoge | Am Auslöser öffnen, zum Ursprung zurückkehren. Ein Sheet mit Schließen, Zurück, Escape und Fokus-Rückgabe. Wischen nur zusätzlich | 230–320 ms auf, 150–200 ms zu |
| Listen, Filter, Detailansicht | Positionen per FLIP oder gemeinsamem Element verbinden. Scrollposition und Identität erhalten | 180–320 ms |
| Eingaben | Fokus hervorheben, Fehler am Feld erklären, optional kurze Bestätigung | 120–200 ms |
| Daten laden | Platzhalter in Inhalte überblenden. Bei Aktionen Button zum Fortschritt überführen, ohne bekannte Dauer unbestimmte Anzeige verwenden | 150–220 ms Übergang |
| Abschluss oder Fehler | Häkchen oder einzelner Impuls erst bei bestätigtem Erfolg. Fehler mit Text und erneutem Versuch | 250–400 ms |
| Zahlen und Diagramme | Änderungen gezielt hervorheben, Werte lesbar halten, bei schneller Aktualisierung Rollen auslassen | 150–300 ms |
| Live-Messung, Audio | Gedämpfter Zeiger, aktive Quelle markieren, Erfolg erst nach stabilem Signal einmal anzeigen. Messwerte nie verfälschen | 100–200 ms |
| Tag und Nacht | Farbwechsel ohne Aufblitzen, Kontrast während des Übergangs prüfen | 200–350 ms |

## Umsetzung und Prüfung

- Nutze vorhandene Werkzeuge, vorzugsweise CSS für einfache Übergänge, Web Animations API für steuerbare Abläufe. Bevorzuge transform und opacity. Vermeide Layoutmessungen pro Frame, große animierte Unschärfen und unnötige Abhängigkeiten. Pausiere unsichtbare Animationen.
- Verarbeite Eingaben sofort. Unterbrich oder kehre laufende Übergänge bei erneuter Eingabe um. Halte Logik, Fokus und endgültigen Zustand unabhängig von Animationsereignissen. Verhindere doppelte Aktionen und übereinanderliegende Menüs.
- Beachte prefers-reduced-motion in CSS und JavaScript einschließlich laufender Änderungen. Entferne Raumbewegung, Federn, Rollen und Schleifen bei reduzierter Bewegung. Erhalte vollständige Rückmeldungen über Text, Symbole, Fokus und zugängliche Zustände. Keine reine Farb-, Hover-, Gesten- oder Vibrationsabhängigkeit.
- Prüfe bei mobilen Apps schmale Ansichten, iPhone-Sicherheitsabstände, Touchflächen um 44 CSS-Pixel, Scrollen und Konflikte mit Systemgesten. Nutze verfügbare Vorschau und reale Klicks. Teste schnelle Wiederholung, Abbruch, Fehler, Tastatur, Hell/Dunkel und reduzierte Bewegung, soweit relevant. Prüfe Zwischenzustände und Endpositionen. Unterscheide Simulation und echte Gerätetests.

## Komponenten und Anwendungsfälle

### Slider, Medien und direkte Manipulation

- **Wertregler und Bereiche** — Griff, Füllung, Wertblase und Vorschau folgen dem Finger direkt. Raste beim Loslassen an erlaubten Schritten ein. Halte den Wert an den Rändern sichtbar. Bei zwei Griffen getrennte Namen, Mindestabstand und konsistente Grenzen sicherstellen. Biete Pfeiltasten und präzise Eingabe für exakte Werte.
- **Bildslider, Karussells und Produktgalerien** — Nutze horizontales Scroll-Snap mit natürlichem Schwung, sichtbaren Pfeilen, Positionsanzeige und optionalen Vorschaubildern. Ziehrichtung früh erkennen, vertikales Scrollen erlauben. Abgebrochene Gesten federn zurück. Aktualisiere Position und zugängliche Beschriftung beim Einrasten. Bei einem Element Navigation ausblenden. Standardmäßig kein Autoplay. Falls erwünscht, Pause anbieten und bei Fokus, Interaktion, unsichtbarem Tab oder reduzierter Bewegung anhalten.
- **Vorher/Nachher** — Verschiebe die Trennlinie mit Griff und Tastatur. Halte beide Bilder deckungsgleich und die Beschriftungen lesbar.
- **Lightbox und Zoom** — Öffne vom Vorschaubild aus. Vergrößere um den Berührungspunkt, begrenze Verschiebung und biete Plus, Minus und Zurücksetzen. Erhalte die Browser-Vergrößerung. Beim Schließen Fokus und Scrollposition wiederherstellen.
- **Video, Audio und Zeitachsen** — Synchronisiere Play/Pause, Pufferstand, Kapitel, Vorschau und Abspielkopf mit dem Player. Beim Ziehen Vorschau vom bestätigten Stand unterscheiden. Berücksichtige Stummschaltung, Untertitel, Vollbild und Verbindungsabbrüche.
- **Karten, Pläne, Canvas und 3D** — Halte den gewählten Ort beim Zoomen stabil. Gruppiere Marker bei Maßstabswechsel. Biete Listenansicht, Richtungstasten und Zurücksetzen. Keine Kamerafahrt bei reduzierter Bewegung.
- **Physik** — Nutze elastischen Widerstand an Grenzen, Geschwindigkeit zum Entscheiden zwischen Einrasten und Zurückfedern, gedämpfte Federn für Zeiger. Dezente Neigung, Tiefenstaffelung, Nachlauf, Squash-and-Stretch, Schwerkraft und magnetisches Einrasten nur an passenden beweglichen Objekten. Halte Trefferflächen stabil. Verarbeite pointercancel, verlorene Pointer und Gerätewechsel.

### Kalender, Zeiten und Buchungen

- **Monatswechsel** — Im deutschen Kalender kommt der nächste Monat von rechts, der vorherige von links. Bewege nur das Datumsraster für etwa 200–260 ms. Halte Kopfzeile, Wochentage und Pfeile stabil. Aktualisiere Titel, Termine, Markierung und Zusammenfassung gemeinsam. Spiegel räumliche Bewegungen bei Rechts-nach-links-Layouts. Bei reduzierter Bewegung sofort wechseln.
- **Schnelles Blättern** — Berechne jedes Ziel vom zuletzt angeforderten Monat. Brich alte Übergänge ab und ignoriere verspätete Daten. Vermeide doppelte fokussierbare Raster und Ansagen. Bei Übergängen zwischen vier, fünf und sechs Wochen reserviere Platz oder passe die Höhe weich an.
- **Datumslogik** — Berechne Monate als Kalenderwerte, erhalte den gewünschten Monatstag für die Rückkehr aus kurzen Monaten. Trenne angezeigten Monat, Tastaturfokus, heute und ausgewähltes Datum. Teste 31. Januar über Februar bis März, Schaltjahr, Dezember/Januar, Zeitumstellung, lokale Wochenanfänge und gesperrte Daten.
- **Tag, Woche, Quartal, Jahr, Agenda** — Verschiebe die Auswahl mit dem Zeitraum. Bei großen Sprüngen und „Heute“ kurz überblenden. Beim Ansichtswechsel denselben Tag sichtbar halten. Ergänze Wischen durch Schaltflächen und Tastatur.
- **Datumsspanne und Uhrzeit** — Vorschau zwischen Start und Ende, sichtbare Grenzen und eindeutige Bestätigung. Zeiträder rasten auf gültigen Intervallen ein. Biete direkte Eingabe und zeige Zeitzone bei Bedarf.
- **Terminverschiebung und Buchung** — Beim Ziehen Zielzeit und Konflikte zeigen, am Raster einrasten, bei Ablehnung zurückkehren. Verfügbarkeit und Reservierung erst nach Bestätigung als sicher darstellen.

### Texte, Formulare und Auswahl

- **Text und Überschriften** — Kurze Überblendung oder gerichteter Austausch bei Status-, Sprach- und Inhaltswechseln. Zeilenweise Enthüllung, Masken, Unschärfe oder Schreibmaschineneffekt nur für passende Inszenierungen. Vollständigen Text zugänglich halten. Keine wiederholten Ansagen pro Zeichen.
- **Mehr lesen, FAQ und Akkordeons** — Pfeil drehen, tatsächliche Inhaltshöhe animieren, Folgeinhalt mitführen. Bei nachgeladenen Bildern und Schriftwechseln nachmessen, anschließend natürliche Höhe zulassen. Schnelles Umkehren von der aktuellen Höhe starten. Fokus vor dem Einklappen aus dem Inhalt holen.
- **Eingabe und Textarea** — Fokusrahmen, dauerhaft verständliches Label, mitwachsendes Textfeld, Zeichenlimit, Hilfetext und Fehlerbereich koordinieren. Cursor und Scrollposition bei Einfügen, Löschen, Bildschirmtastatur und Eingabemethoden erhalten.
- **Dropdown, Combobox und Mehrfachwahl** — Am Auslöser öffnen, verfügbaren Platz oben und unten prüfen. Aktive Option sichtbar halten, Pfeiltasten, Enter, Escape, Außentippen und Fokus-Rückgabe behandeln. Native Auswahl bewahren, wenn sie die Aufgabe erfüllt. Keine überlagerten Auswahlfenster. Chips beim Hinzufügen und Entfernen neu anordnen.
- **Suche und Filter** — Suchfeld am Symbol erweitern, Suchvorschläge, Trefferzahl und Ergebnisse synchronisieren. Veraltete Anfragen verwerfen, vorhandene Ergebnisse während kurzer Wartezeiten erhalten. Leere Suche und keine Treffer unterscheiden.
- **Checkbox, Radio, Favoriten, Farben und Kopieren** — Häkchen zeichnen, Punkt oder Auswahlring gleiten lassen. Bei Favoriten optional ein kurzer Herzimpuls. Kopierbestätigung nur nach erfolgreichem Schreiben. Unabhängig von Farbe und Bewegung lesbare Zustände anbieten.
- **Anmeldung und mehrstufige Formulare** — Passwortanzeige, Codeeingabe, Fortschritt, Zurück und Korrekturen koordinieren. Einfügen und Autofill erhalten. Bei Fehlern zum ersten betroffenen Feld führen. Eingaben beim Schrittwechsel bewahren.

### Seitenaufbau, Navigation und Scrollen

- **Startseite und Landingpage** — Ein gezielter Auftakt für das wichtigste Motiv. Inhalt und Hauptaktion sofort verfügbar halten. Bei deaktiviertem Skript darf kein wesentlicher Inhalt durch Animationsstile verborgen bleiben.
- **Header, Sidebar, Mega-Menü, Fußzeile** — Navigation bei Bedarf kompakt machen. Fokus, Sprungmarken und Rückkehr zur vorherigen Position berücksichtigen. Hover durch Klick und Tastatur ergänzen. Untermenüs innerhalb derselben Ebene führen, soweit sinnvoll.
- **Tabs, Seitenwechsel und Breadcrumbs** — Aktive Markierung in tatsächlicher Breite verschieben. Vorwärts und zurück räumlich konsistent behandeln. Direktlinks, Browserhistorie, Zurück-Geste und Seitenwiederherstellung testen.
- **Scroll-Fortschritt und Inhaltsverzeichnis** — Aktiven Abschnitt markieren, Sprungziel unter fixierten Kopfzeilen freihalten. Einblendungen höchstens einmal auslösen. Keine erzwungenen Scrollgeschwindigkeiten. Parallaxe und fixierte Erzählsequenzen nur bei erkennbarem Nutzen.
- **Dialoge, Sheets, Tooltips und Kontextmenüs** — Verankerung und Bildschirmränder beachten. Modale Inhalte vom Hintergrund trennen, Schließen und Fokusführung über alle Eingabearten sichern. Ziehgriff und inneres Scrollen getrennt behandeln. Kurze Hilfetexte auch bei Tastaturfokus zeigen.
- **Responsive Wechsel** — Orientierung, Fenstergröße, Split View, Bildschirmtastatur, sichere Ränder und Schriftvergrößerung prüfen. Nach Größenänderung Positionen neu bestimmen. Keine Dauerschleife aus Messung und Layoutänderung.

### Daten, Arbeit und Transaktionen

- **Tabellen und Dashboards** — Sortierrichtung, Zeilenverschiebung, geänderte Zellen, Summen, Pagination und Diagramm gemeinsam aktualisieren. Stabile Schlüssel, tabellarische Ziffern und feste Spaltenbreiten verwenden. Bei großen Listen nur sichtbare Änderungen animieren.
- **Diagramme** — Achsen und Daten skalengetreu überführen. Beim Zeitraumwechsel echte Datenpunkte zuordnen. Bei inkompatiblen Reihen überblenden. Fadenkreuz und Tooltip per Finger und Tastatur führen. Endwerte als Text zugänglich halten.
- **Drag-and-drop, Kanban und Dateibäume** — Greifpunkt, Platzhalter, erlaubtes Ziel, Randscrollen und Einrasten zeigen. Abbruch, Rückgängig und Verschieben ohne Ziehen ermöglichen. Bei Virtualisierung keine falschen Zeilen mitbewegen.
- **Shop und Checkout** — Varianten, Produktbild, Verfügbarkeit, Warenkorb, Menge und Preis synchronisieren. Rückmeldungen am Auslöser platzieren. Doppelte Buchungen verhindern. Keine Erfolgsanimation vor bestätigter Zahlung.
- **Upload, Download und Synchronisierung** — Fortschritt pro Datei, Abbruch, Wiederaufnahme, Verarbeitung und Fehler trennen. Nur gemessenen Fortschritt als Prozent zeigen. Offline, erneute Verbindung und Konflikte sichtbar behandeln.
- **Chat, Editor und Zusammenarbeit** — Eingehende Nachrichten, Schreibstatus, Streaming, Speichern und Änderungen anderer Personen unterscheiden. Nur am Listenende automatisch folgen. Beim Lesen älterer Inhalte Position halten und neue Nachrichten ankündigen.
- **Benachrichtigungen und Systemzustände** — Badge, Toast, Banner, leere Ansicht, Fehlerseite, Berechtigungsanfrage, Installation und Update berücksichtigen. Meldungen bündeln, wichtige Aktionen erreichbar halten und Zeitlimits bei Fokus pausieren.
- **Sensoren und Instrumente** — Wellenform, Pegel, Zeiger und aktive Quelle an echte Messdaten koppeln. Bei Stille ausblenden. Stabilität über Zeit und Toleranz prüfen, Erfolg pro Übergang einmal bestätigen. Beim Wechsel nur betroffene Elemente bewegen. Haptik ausschließlich als optionale Ergänzung.

## Abschlussprüfung

Prüfe für betroffene Komponenten den normalen Ablauf, den Rückweg und einen Störfall. Teste schnelles Hin und Her, leere und lange Inhalte, verzögerte Antworten, Ausfall, Tastatur und Touch. Achte beim Wechsel auf springende Nachbarelemente, verlorenen Fokus, doppelte Ansagen und veraltete Werte. Bei reduzierter Bewegung muss jedes Ziel ohne Animation erreichbar bleiben. Bei fehlender Unterstützung für eine Animations-API direkt zum funktionierenden Endzustand wechseln. Nenne nur tatsächlich durchgeführte Prüfungen.
