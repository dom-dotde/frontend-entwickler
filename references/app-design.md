# Designvorgaben für Apps

Stand 1.2. Gilt für jede App, unabhängig von Thema und Technik.

## 1. Auftrag an die KI

```text
Setze die App nach diesen Vorgaben um. Das Design ist entschieden. Frage nicht nach
Farben, Stil, Schrift, Menüs oder Bewegung und schlage keine Varianten vor. Frage nur
nach, wenn unklar ist, was die App fachlich leisten soll.

   Übernimm Basis-CSS, Basis-Bewegung und Basis-JS aus den Abschnitten 11 bis 13
   unverändert und in dieser Reihenfolge. Die App besteht aus eigenen Ansichten, die
   diese Bausteine verwenden.
   Ergänze nur, was ein Thema wirklich braucht, und leite es aus einem vorhandenen
   Baustein ab: gleiche Radien, Farben, Schriftgrade und Zeiten.
   Weichen Wünsche des Nutzers von den Vorgaben ab, gilt der Wunsch. Alles Übrige
   bleibt.
   Prüfe vor der Übergabe die Liste in Abschnitt 10.

Fest: Himmel, Milchglaskarten, Farben, Schrift, Maße, Aufbau der Seite, Menüs, Blätter,
Meldungen, Bewegung, Sprache.
Frei: Name, Symbol der App, Zahl und Inhalt der Reiter, Symbole im vorgegebenen
Strichstil, Filter, Aktionen und höchstens ein eigenes Bildelement je App (Abschnitt 5).
```

## 2. Leitidee

```text
Hinter der App steht der Himmel zur aktuellen Tageszeit. Darauf liegen ruhige Karten aus
Milchglas. Die wichtigste Aussage steht groß oben, die wichtigste Handlung liegt unten in
Daumennähe. Die App zeigt Zustände als Bild oder Füllstand und erst danach als Zahl.

   Jede Ansicht beantwortet in einer Sekunde: Wie ist der Stand, was kann ich tun?
   Nichts springt. Kopf, Leisten und Karten behalten beim Aktualisieren Platz und Höhe.
   Keine ungefragten Hinweise, Einführungen, Werbetexte oder Zierelemente.
```

## 3. Aufbau und Menüs

```text
Von oben nach unten, in jeder App gleich:

  Bereich          Regel

                   Große Überschrift mit dem Stand als Aussage („5,25 Stunden“, „2 sind
  Kopf             trocken“), höchstens etwa 16 Zeichen. Darunter genau eine Zeile Ergänzung.
                   Rechts oben immer die runde Taste für Einstellungen.

                   Nur, wenn sich Inhalte sinnvoll eingrenzen lassen. Reihenfolge: Favoriten,
  Filterchips
                   Alle, dann die Gruppen des Themas. Die Zeile scrollt waagerecht.

  Inhalt           Karten, Listen und Kacheln, nach Gruppen gegliedert. Häufiges zuerst.

                   Schwebt über den Reitern. Nur für Handlungen, die für die ganze Ansicht
  Aktionsleiste    gelten. Oben klein, worauf sie wirkt („Alle Pflanzen“). Höchstens zwei Tasten
                   mit Text und zwei nur mit Symbol. Fehlt sie, entfällt sie ganz.

                   Drei bis fünf, schwebend am unteren Rand, Symbol über kurzem Wort. Erster
  Reiter
                   Reiter ist der Alltag, danach nach Häufigkeit.


Reiter für ein neues Thema finden: 1. das Hauptobjekt oder der heutige Stand, 2.
Sammlungen oder Abläufe, 3. Zeit oder Planung, 4. Auswertung oder Verlauf, 5. Austausch
oder Extras. Nur aufnehmen, was das Thema braucht. Einstellungen sind nie ein Reiter.

Ebenen: Es gibt genau zwei, die Ansicht und das Blatt. Einzelheiten, Bearbeiten, Auswählen,
Ordnen und Einstellungen öffnen sich als Blatt von unten, auf großen Bildschirmen mittig.
Blatt: links Schließen, mittig Titel, rechts „Sichern“, sofern etwas zu sichern ist. Keine
Seitenmenüs, keine Aufklappmenüs, keine Browserdialoge.

Einstellungen: ein Blatt mit gruppierten Listen in dieser Reihenfolge: Verbindung oder
Konto, Inhalte und Ordnen, Darstellung (Nach Tageszeit, Hell, Dunkel), Daten und Diagnose,
Abmelden.

Große Bildschirme ab 900 px: dieselben Menüs an derselben Stelle, Inhalt bis 1080 px
breit, Karten zweispaltig ( .cols ), Tabellen über die volle Breite ( .wide ).
```

## 4. Farben, Schrift, Maße

```text
Die Werte stehen im Basis-CSS. Verwende immer die Variablen und nie eigene Farbcodes.


  Rolle                    Variable                        Verwendung

                                                           Was man antippen kann, aktive
  Handlung                 --tint
                                                           Auswahl

  Aktiv, Menge             --glow , --sun                  Füllstand, Balken, Favorit

  Erfolg,
                           --on                            Schalter, bestätigtes Halten
  eingeschaltet

 Fehler, Löschen         --bad                         Nur dafür

 Text                    --ink , --soft                Haupttext, Nebentext

                         --card , --fill , --          Karte, Bedienfläche, schwebende
 Flächen
                        glass                          Leiste


   Der Himmel färbt den Hintergrund nach Sonnenstand, nachts mit Sternen. Die
   Durchsicht der Karten passt sich an, damit kleine Schrift lesbar bleibt. Nach
   Sonnenuntergang wird die App dunkel, außer der Nutzer legt etwas anderes fest.
   Blätter sind deckend und neutral, weil dort gelesen und getippt wird.
   Systemschrift. Überschrift 34/700, Kartentitel 20/700, Text 17/400, Kacheltitel 15/650,
   Nebentext 14, Reiter 11/600. Zahlen mit gleicher Ziffernbreite ( .num ).
   Radien: Karte 26, Kachel 20, Blatt 34, Tasten ganz rund. Abstand zwischen Karten 12,
   Seitenrand 16.
   Schwebende Leisten liegen nah am Rand: seitlich 10, unten 10, auf iPhones mit Home-
   Balken 20 und damit 6 über dem Balken ( --dock-x , --dock-y ). Meldung und unterer
   Freiraum richten sich danach.
   Tippflächen mindestens 44 × 44. Tasten für Wochentage dürfen auf schmalen Geräten
   schmaler sein.
   Keine Verläufe außer dem Himmel, keine Schlagschatten an Karten, keine Rahmen, keine
   Emojis.

Symbole: 24er-Raster, nur Linien, Stärke 2,1, runde Enden. App-Symbol: Papierschnitt,
wenige übereinanderliegende Papierformen mit weichem Schatten, ein Motiv, keine Schrift,
1024 × 1024 ohne abgerundete Ecken.
```

## 5. Bausteine

```text
 Aufgabe             Baustein

 Gruppe mit
 Titel, Stand und    .box mit header
 Tasten

 Aufzählung,
 Formular,           .list mit .row
 Einstellungen

 Ding mit            UI.tileHTML und UI.bindTile : Tippen löst die häufigste Handlung
 Zustand oder        aus, waagerecht ziehen stellt den Wert ein, drei Punkte öffnen
 Menge               Einzelheiten

 An oder aus          UI.sw , wirkt sofort


 Auswahl aus
 mehreren            bis 3: .seg , mehrere gleichzeitig: .tags , lange Liste: UI.pick



 Uhrzeit, Text,
                      UI.time , UI.field , Regler input[type=range]
 Zahl

 Neu anlegen         letzte Zeile der Liste: .row.act mit Plus

 Favorit              UI.star , wirkt sofort und lässt sich zurücknehmen


 Reihenfolge         Blatt „Ordnen“ mit UI.sorter

 Vergleich von
                      UI.bars
 Mengen

 Genaue Zahlen        table in .scroll , Text links, Zahlen rechts


 Einzige
 Hauptaktion          .main
 ohne Liste


Eigenes Bildelement: Wenn ein Gegenstand des Themas seinen Zustand bildlich zeigen
kann, darf eine Kachel dieses Bild tragen, etwa ein Glas mit Füllstand oder eine Karte mit
Strecke. Es steuert sich direkt am Bild, hat dieselben Radien und kommt nur an einer Stelle
der App vor.
```

## 6. Verhalten

```text
   Sofort handeln, dann Rückgängig anbieten. Keine Rückfragen vorab. Die Meldung
   nennt das Ergebnis („Eintrag gelöscht“) und trägt „Rückgängig“.
   Löschen in einem Blatt: dieselbe Taste zweimal tippen ( UI.confirmTap ), danach
   Rückgängig.
   Folgenreiches, das sich nicht zurücknehmen lässt, zum Beispiel Senden, Bezahlen
   oder Öffnen einer Tür: eine Sekunde halten, dann loslassen ( UI.hold ). Nie in
   Sammelaktionen.
   Ziehen ist Vorschau. Der Wert gilt erst beim Loslassen. Abbruch stellt den alten Wert
   her. Zu jeder Geste gibt es einen Weg mit Tippen und Tastatur.
   Zustände: Beim Laden bleibt der letzte Stand sichtbar, beim ersten Mal stehen
   Platzhalter ( .sk ) in Endgröße. Leere Bereiche nennen den nächsten Schritt mit Taste
   ( .empty ). Fehler erscheinen im betroffenen Bereich mit Ursache und „Erneut“ ( .err ).
   Ohne Verbindung bleibt alles lesbar und der Kopf nennt den letzten bekannten Stand.
   Erfolg erst melden, wenn er bestätigt ist. Ein Doppeltipp wirkt nur einmal. Eingaben

   gehen beim Aktualisieren nicht verloren.
   Favoriten stehen an jedem wichtigen Ding an derselben Stelle. Gibt es welche, startet
   die App mit ihnen.
```

## 7. Bewegung

```text
Alles Antippbare reagiert deutlich spürbar, alles Verschiebbare folgt dem Finger. Die Basis
liefert das fertig. Die Werte stehen nur in der Basis-Bewegung ( SPRING , GROW , TIME ,
GESTURE ).

Grundsätze: Der Finger führt ohne Nachlauf. Beim Loslassen übernimmt eine Feder Ort und
Schwung. Jede Bewegung lässt sich unterbrechen und setzt dort fort, wo sie gerade steht.
Keine verzögert einen Befehl oder behauptet etwas Unbestätigtes.


 Anlass             Verhalten

                    Das Element wächst: runde Tasten auf 118 %, Tasten auf 109 %, Kacheln
 Drücken            auf 104,5 % mit leichter Neigung zum Finger, Zeilen auf 102 %, Zeichen in
                    den Leisten auf 130 %. Auch ein kurzer Tipp bleibt 150 ms sichtbar.

 Gedrückt           Die Taste folgt wie am Gummiband bis 18 px, dehnt sich in Zugrichtung
 ziehen             und federt zurück.

                    Ganze Seiten schieben sich nebeneinander, per Reiter oder durch
                    Wischen. Karten laufen leicht versetzt nach. Gewechselt wird ab einem
 Seite wechseln
                    Drittel der Breite oder mit Schwung, an der letzten Seite gibt der Rand
                    nach.

                    Kopf und Filterzeile stehen, nur der Inhalt schiebt sich. Die Auswahlfläche
 Filter wechseln
                    gleitet mit.

 Reiter,
 Umschalter,        Lassen sich durchgleiten. Es gilt das Ziel beim Loslassen.
 Aktionsleiste

 Schalter           Tippen oder schieben, der Knopf wird beim Drücken breiter.

                    Folgt dem Finger, gibt an den Enden nach. Beim Einschalten breitet sich
 Füllstand
                    die Farbe vom Finger aus.

                    Gleitet herein, Inhalte folgen gestaffelt. Am Kopf nach unten ziehen
 Blatt
                    schließt. Ist etwas ungesichert, federt es zurück.

 Meldung            Steigt auf, lässt sich nach unten wegwischen.

 Listen ändern,
                    Was bleibt, gleitet an seinen neuen Platz. Neues wächst hinein.
 Ordnen

 Werte ändern        Neuer Text schiebt sich kurz von unten ein.

 Herunterziehen      Gibt nach. Mit refresh() in der App holt es den neuesten Stand.



 Feder      Schwingdauer, Nachschwingen           Für

 press      0,36 s, 0,48                          Loslassen von Tasten und Kacheln

 snap       0,30 s, 0,20                          Auswahlflächen, Füllstand, Ablegen, Listen

 glide      0,36 s, 0,06                          Blätter, Meldung, Herunterziehen

 page       0,44 s, 0,05                          Seiten und Filter

 pop        0,34 s, 0,45                          Kleine Zeichen


Bewusst weggelassen: Dauerschleifen ohne laufenden Vorgang, künstliche Wartezeiten,
Erfolgszeichen ohne Bestätigung, Auslösen von Folgenreichem durch Schwung. Bei
„Bewegung reduzieren“ erscheinen Endzustände sofort, das Drücken zeigt sich durch
leichte Transparenz.
```

## 8. Sprache

```text
   Deutsch, du-Form, kurze vollständige Aussagen ohne Ausrufezeichen. Andere Sprache
   nur auf Wunsch.
   Tasten nennen die Handlung: „Eintrag löschen“, nicht „OK“. Das Wort auf der Taste kehrt
   in der Meldung wieder.
   Fehler nennen Ursache und nächsten Schritt: „Der Sensor antwortet nicht. Prüfe die
   Batterie.“
   Begriffe des Nutzers, keine Technikwörter, keine Codes. Zahlen und Daten in deutscher
   Schreibweise: 1,5 h, 70 %, 08:00.
```

## 9. Technik

```text
   Web, PWA, Desktop-Hülle, Scriptable: Basis direkt verwenden. Eine HTML-Datei
   genügt für kleine Apps, keine fremden Bibliotheken ohne Grund.
   React, Vue und ähnliche: CSS unverändert übernehmen, Bausteine mit denselben
   Klassen und demselben Verhalten als Komponenten bauen.
   Native Apps (SwiftUI, Kotlin, Flutter): Werte, Aufbau und Verhalten übertragen.
   Systembedienelemente nur, wo sie die Form nicht verändern, etwa Zeiträder.
   Inhalte aus fremden Quellen immer mit UI.esc ausgeben. Schlüssel und Passwörter nie
   in Seite, Protokoll oder Meldung.

     Daten und Darstellung trennen: Zustand ändern, dann UI.render() . Vorhandene
     Elemente bleiben dabei erhalten. Deshalb in bind immer onclick , onchange usw.
     setzen, nie addEventListener , und Wiederholtes mit eindeutigem data-id oder
     ähnlichem kennzeichnen.


```

## 10. Prüfung vor der Übergabe

```text
 1. Breiten 320, 402 und 1280 px: nichts läuft aus dem Rahmen, kein Text ist gequetscht.
 2. Hell um 10 Uhr, dunkel um 22 Uhr, dazu Sonnenuntergang: Auch kleine Schrift ist lesbar.
 3. Jede Ansicht und jedes Blatt geöffnet, jede Taste tut etwas. Kein Fehler in der Konsole.
 4. Lange Namen, leere Listen, Ausfall der Verbindung, Doppeltipp, Abbruch beim Ziehen.
 5. Tastatur: Fokus sichtbar, Escape schließt, danach steht der Fokus wieder am Auslöser.
 6. Beim Aktualisieren springt nichts. Seiten, Reiter, Umschalter, Kacheln und Blätter folgen
   dem Finger, schnelles Hin und Her endet richtig, abgebrochenes Ziehen kehrt zurück.
   Dasselbe mit reduzierter Bewegung.
 7. Drei bis fünf Reiter, Einstellungen oben rechts, höchstens ein eigenes Bildelement.

Berichte danach kurz, was gebaut und was tatsächlich geprüft wurde.
```

## 11–13. Basisdateien

1. [Basis-CSS](../assets/ui.css)
2. [Basis-Bewegung](../assets/motion.js)
3. [Basis-JS](../assets/ui.js)

[Beispiel-App aus Abschnitt 9](../assets/beispiel.html)
