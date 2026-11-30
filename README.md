# Kleine Putzfreunde · Zahnputz-App

Eine helle, eigenständige Zahnputz-PWA fürs Handy im Hochformat: Putz-Freund zum Nachmachen, Glitzerzähne und Putz-Reisen mit 24 Sammelbildern. Große Tier- und Symbolknöpfe funktionieren ohne Lesen. Ein Elternteil begleitet die Kinder und putzt nach.

## Starten und installieren

1. Für einen lokalen Blick `STARTEN.cmd` doppelklicken. Die dort angezeigte Adresse im Browser öffnen. Das Konsolenfenster zum Beenden mit Strg+C schließen. Das Serverprotokoll liegt in `tools/lokal.log`.
2. Für GitHub Pages ein eigenes öffentliches Repository anlegen, den Ordnerinhalt hochladen und unter **Settings → Pages → Deploy from a branch → main → / (root)** aktivieren. Keine Build- oder Paketinstallation nötig. Die App unterstützt den Repository-Unterpfad.
3. Auf dem Samsung Galaxy S23 die Pages-Adresse in Chrome öffnen. Unten auf **„Bereit fürs Offline-Abenteuer“** warten. Im Chrome-Menü **„Zum Startbildschirm hinzufügen“** bzw. **„App installieren“** wählen. Danach funktioniert die App auch im Flugmodus. Der erste vollständige Aufruf benötigt eine Verbindung. Direktes Öffnen von `index.html` als Datei unterstützt keine PWA.

## Bedienung

Tier auswählen, dann eines der drei Spiele wählen. Standard: Bär 120 Sekunden, Hase 60 Sekunden. Farben und Symbole zeigen die sechs Mundbereiche; die Bürste und die farbige Zahnfläche geben die Stelle vor. Pause/Weiter und Ton sind große Bildknöpfe. Die Haustaste führt erst nach **2 Sekunden Halten** zur Spielauswahl. Jeder fertige Durchgang gibt einen Stern; Putz-Reisen geben außerdem ein Bild fürs eigene Album. Bis das Album vollständig ist, werden neue Bilder bevorzugt. Nach 10 und 20 Bildern wartet jeweils eine Regenbogenreise. Bei vollem Album sind Wiederholungen möglich.

Das kleine Zahnrad auf dem Startbild **3 Sekunden halten**: optional Namen, sechs Tiere, Farben und Dauer einstellen, Kinder hinzufügen/entfernen, Ton umschalten, Sterne und Album mit Rückfrage zurücksetzen, JSON exportieren. Das letzte Kinderprofil kann nicht entfernt werden. Reset und Entfernen lassen den bisherigen Verlauf mit Kind-ID für den Export erhalten. Der Halteschutz ist eine Bedienhürde, keine Zugangssperre mit Passwort.

Beim Wechsel in eine andere App pausiert das Spiel. Danach bewusst auf Weiter drücken. Die Bildschirm-Wachhaltung wird während des Spiels angefordert; falls Chrome sie nicht anbietet, bleibt die normale Bildschirmabschaltung des Handys wirksam. Töne entstehen lokal per WebAudio. Ansagen verwenden ausschließlich eine **lokal installierte deutsche Stimme**; sonst bleiben nur Töne. Der Tonschalter gilt für alle Profile.

## Dateien und Anpassung

| Datei | Zweck |
| --- | --- |
| `index.html`, `style.css` | Einstieg, Gestaltung, Animationen und große Bedienelemente |
| `app.js` | Ansichten, Spiele, Halteschutz, Elternbereich und Wake Lock |
| `config.js` | Gesamtdauer, Kurzvariante, Abschnittszeiten, Farb-/Symbolzuordnung, Welten |
| `grafik.js` | Eigene SVG-Tiere, Mundflächen, Landschaften, Motive und Knopfbilder |
| `audio.js` | Eigene Tonfolgen und lokale deutsche Sprachausgabe |
| `signal.js` | Austauschbare Schnittstelle `putzSignal` |
| `store.js` | Versionierter Speicher, Profile und Reisebelohnungen |
| `manifest.webmanifest`, `sw.js`, `icons/` | PWA, Offlinecache und selbst gezeichnete PNG-Icons |
| `tools/` | Prüfungen, Icon-Erzeugung, Testserver und Handy-Screenshots |
| `PRUEFEN.cmd`, `STARTEN.cmd` | Windows-Einstiege mit Protokoll |

In `config.js` sind `dauer_s` und `kurz_s` die auswählbaren Gesamtdauern. Vorhandene Profile behalten ihre gespeicherte Dauer; im Elternbereich neu auswählen. `sekunden` pro Abschnitt bestimmt dessen relativen Anteil an der Gesamtdauer. Abschnitte können entfernt oder umgeordnet werden; die sechs anatomischen `id`-Werte beibehalten, damit die passenden Flächen leuchten. Symbole und Farben sind unabhängig davon änderbar. Bei neuen Symbolen `grafik.js` ergänzen. Neue Welten/Motive benötigen eine eigene SVG-Zeichnung und gegebenenfalls eine Anpassung der Albumtexte.

`putzSignal.aktiv()` verknüpft den Pauseknopf mit einer synchronen Quelle. Eine spätere Erkennung kann `putzSignal.setzeQuelle(() => letzterWert)` verwenden. `true` lässt die Spielzeit weiterlaufen, `false` hält Spielzeit und Animationen an. Standardmäßig liefert die Quelle immer `true`. Es ist keine Erkennung eingebaut.

Nach Änderungen an App-Dateien die Konstante `CACHE_VERSION` in `sw.js` erhöhen. Neue Laufzeitdateien zur Liste `DATEIEN` hinzufügen. Neue Versionen werden beim nächsten Online-Aufruf installiert; danach gegebenenfalls erneut öffnen. README, Prüfwerkzeuge und Screenshots gehören nicht zum Laufzeitcache.

## Daten und Datenschutz

Keine Kamera, kein Mikrofon, keine Konten, Werbung, Analyse oder fremden Ressourcen. Nach dem ersten Laden ist keine Netzwerkverbindung erforderlich. Beim Online-Aufruf lädt bzw. aktualisiert der eigene Pages-Host die App-Dateien. Sprachausgabe verwendet keinen Online-Sprachdienst. Alle Profildaten bleiben in **einem localStorage-Schlüssel `kleine-putzfreunde`** im Handy-Browser. Der Host erhält keine Profildaten von der App.

Der JSON-Export enthält `version: 1`, `ton`, `kinder` und `verlauf`. Je Durchgang: `kind_id`, `spiel` (`a`/`b`/`c`), `start` (ISO-Zeit), `dauer_s` (aktive Putzzeit), `abgeschlossen`, `pausen_s` (echte Pausenzeit), `sammelbild_id` oder `null`. Ein begonnener Durchgang wird sofort als unvollständig angelegt, bei Abschnittswechseln/Pause aktualisiert und erst am Ende abgeschlossen. Beim abrupten Schließen können die letzten Sekunden seit der letzten Speicherung fehlen. Export selbst sicher aufbewahren. Browserdaten löschen entfernt auch Profile und Offlinecache; regelmäßig exportieren. Ein Import ist nicht vorgesehen. Bei unlesbarem Speicherformat verhindert die App ein Überschreiben und bietet im Elternbereich den Rohdatenexport an.

## Prüfen

`PRUEFEN.cmd` führt mit Python 3.11 die statische Prüfung und bei vorhandenem Node.js die Logiktests aus. Ausgabe in `tools/pruefung.log`.

Einzelaufrufe:

```text
py -3.11 tools/pruefen.py
node --test tools/logik_test.mjs
node tools/browser_test.mjs
```

Der optionale Browsertest benötigt Node.js mit eingebautem WebSocket (hier Version 24) und installiertes Chrome. Er startet einen eigenen Server auf Port 18765 sowie Headless-Chrome auf Port 19224, verwendet nur ein neues Testprofil und beendet beides anschließend. Keine globalen Installationen. Screenshots in `tools/screenshots/` haben **393 × 851 Pixel**; `pruefbericht.json` nennt die geprüften Abläufe. Die Tests erfassen keine echten Profile.

`?schnell=1` beschleunigt die Putzzeit um Faktor 10, etwa 12 bzw. 6 reale Sekunden. Halteschutz und Pausenmessung bleiben in echten Sekunden. Der Verlauf enthält die simulierte Putzzeit. Für den Alltag ohne diesen Parameter öffnen. Icons können mit `py -3.11 tools/icons_erzeugen.py` neu gezeichnet werden.

Auf einem echten S23 bitte Installation, lokale deutsche Stimme und Bildschirm-Wachhaltung prüfen; Headless-Chrome kann diese Gerätefunktionen nicht vollständig bestätigen.
