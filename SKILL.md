---
name: motion-design
description: Bei neuen Apps, PWAs, Websites, Dashboards und Änderungen an interaktiven Frontends proaktiv anwenden, auch ohne ausdrücklichen Animationswunsch. Ergänzt frontend-design bei Layout, Bedienung und UI-Feedback. Wählt und implementiert passende Mikrointeraktionen, Übergänge und barrierearme Alternativen. Auch für Motion Design, Animationen, mobile Bedienung, iPhone und UI-Reviews.
---

# Motion Design

## Aktiv in die Arbeit einbringen

Berücksichtige Bewegung bei jedem relevanten Entwurf und jeder beauftragten UI-Änderung ab der Planung. Arbeite mit frontend-design zusammen, wenn verfügbar. Übernimm dessen visuelle Richtung und vorhandene Designsysteme. Dieser Ablauf funktioniert auch eigenständig.

1. Gehe den wichtigsten Bedienweg durch. Wo muss erkennbar sein, was gedrückt wurde, woher eine Ansicht kommt, was noch läuft oder ob eine Aktion erfolgreich war?
2. Wähle gezielt die wirksamsten Rückmeldungen. Nenne kurz den erwarteten Nutzen und setze sie bei Implementierungsaufträgen direkt in den betroffenen Komponenten um, ohne auf eine Nachfrage nach Animation zu warten. Bei reinen Ideen oder Reviews liefere konkrete Empfehlungen mit Auslöser, Verhalten und Dauer. Respektiere Vorgaben zu statischem Design und den vereinbarten Umfang.
3. Verwende gemeinsame Zeitwerte, Kurven und Komponenten. Gib einer charakteristischen Interaktion Vorrang. Streiche Effekte, die nur Aufmerksamkeit binden. Vermeide konkurrierende Bewegungen, künstliche Wartezeiten und dauerndes Pulsieren.
4. Prüfe das Ergebnis im echten Ablauf und verbessere es. Berichte knapp über den Nutzen, die durchgeführten Tests und offene Geräteprüfungen.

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
