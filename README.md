# ARC Companion V16.00.00 (development)

Inoffizielles Community-Tool für ARC Raiders. ARC Companion bündelt Ausbauziele, persönliche Planung, Gesamtbedarf, lokalen Bestand, Item-Suche, Quest-Tracking und Community-basierte Raider-Karten in einer mobilen Oberfläche. Übersetzungen und Sprachumschaltung sind – je nach Bereich und Datenlage – für Deutsch, Englisch, Französisch, Spanisch und Italienisch vorhanden. Verfügbar sind DARK-, LIGHT- und BLACK-Darstellung.

## So geht’s

### 1. Aktive Ziele / Werkbank-Stufen
Öffne **Aktive Ziele** und markiere genau die Stationen und Stufen, auf die du aktuell hinarbeitest. Jede aktivierte Stufe liefert ihren Materialbedarf an den Gesamtbedarf. Mehrere Stufen können gleichzeitig aktiv sein. Zusätzliche, nicht als Item geführte Kosten einer Stufe – zum Beispiel Coins – werden ebenfalls berücksichtigt und separat angezeigt.

### 2. Meine Planung, Gesamtbedarf & Bestand
**Meine Planung** bündelt fehlende Materialien, persönliche Sammelziele sowie Werkstatt- und Questziele. Im Bereich **Was fehlt mir?** fasst die App Anforderungen aktiver Werkbank-Stufen, aktiver Quests und aktiver persönlicher Sammelziele zusammen. Für jedes Material siehst du die Gesamtmenge, deinen lokal gespeicherten Bestand und die noch fehlende Menge. Unter **Verwendung anzeigen** lässt sich nachvollziehen, welche Ziele oder Quests den Bedarf verursachen. Zusätzliche Kosten wie Coins erscheinen separat.

Bestandsmengen und Fortschritte werden lokal im Browser/Gerät gespeichert. Sie sind kein Live-Inventar aus ARC Raiders und werden nicht automatisch aus dem Spiel ausgelesen. Du kannst deinen Bestand und gefundene Materialien in der Planung aktualisieren. Die Backup-Funktion dient dazu, Spielerdaten zu sichern und wiederherzustellen.

### 3. Item-Suche
Du musst Itemnamen nicht vollständig eingeben. Die Suche akzeptiert Teilbegriffe und durchsucht deutsche sowie englische Namen.

Die Ergebnisse sind bewusst getrennt:
- **Direkte Treffer**: Items, deren eigener Name zum Suchbegriff passt.
- **Durch Recycling erhältlich**: andere Items, die beim Zerlegen/Recycling das gesuchte Material liefern können. Bei diesen Treffern zeigt **Ergibt / Yields**, welches passende Material entsteht.
- **Mögliche Fundorte**: soweit Daten vorliegen, zeigt die App Community-Angaben zu möglichen ARC-Quellen und Karten. Ein Fund ist damit nicht garantiert.

Damit werden ein direkt gesuchtes Item und mögliche Recycling-Quellen nicht miteinander vermischt.

### 4. Quests
Quests können den Status **Offen**, **Aktiv** oder **Erledigt** erhalten. Der Status wird lokal auf dem Gerät gespeichert.

Wichtig: **Nur aktive Quests fließen in den Gesamtbedarf ein.** Offene und erledigte Quests bleiben im Tracker sichtbar, verändern den Materialbedarf aber nicht. Eine aktive Quest beeinflusst den Bedarf nur, wenn für sie strukturierte benötigte Items vorliegen. Questziele, Auftraggeber, benötigte Items, bereitgestellte Items und Belohnungen werden angezeigt, soweit die Quelldaten diese Informationen enthalten. Einzelne Questziele können zusätzlich als persönliche Checkliste markiert werden. Diese Häkchen werden lokal gespeichert und ändern weder den Queststatus noch den Materialbedarf; sie sind in Backups enthalten.

Questdaten werden unabhängig vom Item-Katalog geladen. Ein Fehler beim Laden der Questdaten soll daher nicht die Item-Suche blockieren.

### 5. Raider-Karten
Der Kartenbereich zeigt **mögliche Raider-Startpositionen** auf mehreren Maps. Die Marker beruhen auf Community-Daten und Vergleichen verschiedener Community-Quellen.

Diese Punkte sind ausdrücklich:
- ungefähre Positionen,
- keine offiziellen oder von Embark bestätigten Spawnkoordinaten,
- keine Garantie, dass an einem Marker in jedem Raid ein Spieler startet,
- **keine Live-Gegnerpositionen** und kein Spieler-Tracking.

Bei Karten oder Positionen mit unvollständiger Datenlage wird dies in der Oberfläche kenntlich gemacht. Unter **Daten & Quellen** stehen die jeweils hinterlegten Community-Quellen und Hinweise zur Kartenbasis.

### 6. Sprache
Die App enthält Übersetzungen für **DE**, **EN**, **FR**, **ES** und **IT**. Der Umfang kann je nach Funktion und Quelldaten variieren. Wenn eine Übersetzung fehlt, kann ein englischer Originaltext oder ein anderer verfügbarer Datenwert erscheinen.

### 7. DARK / LIGHT / BLACK
Die App bietet drei Darstellungen: **DARK**, **LIGHT** und **BLACK**. Die Auswahl wird lokal gespeichert und beim nächsten Öffnen wieder verwendet.

### 8. Datenstatus: LIVE oder BASISDATENSATZ
Der Status oben rechts zeigt, ob der vollständige Item-Katalog geladen wurde oder die App auf einen Fallback zurückgreift:

- **DATEN // LIVE** / **DATA // LIVE**: Der Katalog wurde gerade erfolgreich von Mahcks geprüft.
- **DATEN // MAHCKS-CACHE** / **DATA // MAHCKS CACHE**: Der zuvor geprüfte Mahcks-Katalog kommt aus dem lokalen Browser-Cache. Das Prüfdatum steht im Statushinweis.
- **DATEN // SNAPSHOT** oder **DATEN // GITHUB**: Eine benannte Ersatzquelle ist aktiv.
- **DATEN // BASISDATENSATZ** / **DATA // BASE DATA**: Die App verwendet den lokalen `items.json`-Datensatz.

In der Item-Suche stehen die aktive Quelle, der Datenstand (soweit bekannt) und das letzte erfolgreiche Prüfdatum separat. Bei einer Ersatzquelle kannst du den Katalog direkt erneut laden, ohne deinen Bestand oder deine Ziele zu verändern. Fehlende Treffer im Basisdatensatz sind kein Beleg dafür, dass das Item im Spiel fehlt.

## Datenquellen & Transparenz

ARC Companion ist ein inoffizielles Community-Projekt. Daten können sich durch Spielupdates ändern, Community-Quellen können voneinander abweichen und einzelne Angaben können unvollständig sein. Wo Unsicherheit relevant ist, soll die App sie sichtbar machen statt eine Genauigkeit vorzutäuschen, die die Quelle nicht hergibt.

- **Items / Live-Katalog:** Mahcks `arcraiders-data-api` (`https://arcdata.mahcks.com/v1/items?full=true`). Der Katalog wird paginiert geladen und auf Vollständigkeit der eindeutigen Item-IDs geprüft. Der validierte Katalog wird lokal zwischengespeichert; Ein erfolgreich geprüfter Mahcks-Katalog wird beim Öffnen nach 30 Tagen erneut abgefragt. Für Snapshot und vollständigen GitHub-Ersatz sind es sechs Stunden, für Basisdaten und Teildaten 15 Minuten. Bei fehlgeschlagener Prüfung bleiben vorhandene Daten verfügbar.
- **Item-Fallbacks:** Bei einem HTTP-/Netzwerkfehler oder unvollständigen Item-Katalog (auch bei HTTP 200) versucht die App zunächst den validierten Ramas-Katalog-Snapshot und anschließend den RaidTheory-Katalog auf GitHub. Unvollständige RaidTheory-Daten werden mit lokalen Basisdaten ergänzt. Wenn der Katalog-Ladevorgang insgesamt fehlschlägt, lädt die App `items.json` aus dem Repository.
- **Manuell ergänzte Update-Einträge:** `catalog-data/souls-offering-items-2-3-0.json` ergänzt die fünf neuen Souls-Offering-Materialien sowie den Offering Display Table und sein Design. Diese Community-Datensätze werden auch über Live-, Cache- und Fallback-Kataloge gelegt, wenn der jeweilige Datenanbieter sie noch nicht enthält. Der Snapshot-Build übernimmt dieselbe Ergänzungsdatei.
- **Basisdaten & Quests:** RaidTheory `arcraiders-data` (MIT). Questdateien werden robust in kleinen Batches geladen; einzelne fehlerhafte Dateien sollen den übrigen Tracker nicht unbrauchbar machen. Der Tracker ergänzt bis zu 23 fehlende Story-Quests aus der Community-Quelle ARC Tracker (Datenstand 20.11.2026). Existierende RaidTheory-IDs bleiben unverändert; nicht im Spiel geprüfte Angaben werden gekennzeichnet.
- **Raider-Karten:** Community-basierte Karten- und Spawninformationen. Die konkreten Quellen pro Karte sind in `maps.json` hinterlegt und werden in der App unter **Daten & Quellen** angezeigt. Community-Positionen sind als ungefähr zu verstehen und nicht offiziell von Embark bestätigt.
- **Externe Dienste:** Einzelne Funktionen laden Daten oder Schriftarten von externen Diensten. Diese Funktionen können eingeschränkt sein, wenn die jeweilige Quelle nicht erreichbar ist.

## Funktionsübersicht V15.00.00

- Teilbegriff-Suche mit getrennten direkten Treffern und Recycling-Quellen.
- Anzeige möglicher Item-Fundorte, soweit Community-Daten verfügbar sind.
- Aktive Werkbank-Stufen und persönliche Sammelziele mit lokal gespeichertem Status.
- Gesamtbedarf mit vorhanden/fehlend, Verwendungsdetails und zusätzlichen Kosten.
- Quest-Tracker mit Offen / Aktiv / Erledigt und lokaler Checkliste für einzelne Ziele; nur aktive Quests zählen zum Bedarf.
- Mehrere Community-basierte Raider-Karten mit Zoom, Markern und Quellenhinweisen.
- DARK-, LIGHT- und BLACK-Modus mit lokaler Speicherung.
- Sichtbarer Item-Datenstatus mit Mahcks-Cache, Snapshot, GitHub und lokalem Basisdatensatz, mit Quelldatum und direkter Wiederholung in der Item-Suche.
- Ergänzende Update-Datensätze für die Items aus Live Update 2.3.0; Werte und Fundbereiche sind Community-Daten.
- Item-Suche enthält die 14 Weapon Stencils anhand eines Community-Index sowie den offiziell angekündigten Wreck Set-Eintrag; fehlende Set-Teile und Stencil-Kompatibilitäten werden nicht ergänzt.
- Raider Radio, Community-Stories sowie Hilfe direkt in der App.
- Backup- und Wiederherstellungsfunktion für lokale Spielerdaten.

## Pflegehinweis

Neue oder wesentlich geänderte Funktionen sollen künftig nicht nur technisch eingebaut, sondern auch im Abschnitt **So geht’s** und – falls für Nutzer oder Datenherkunft relevant – in diesem README erklärt werden.

Projekt-Repository: `RamasFieldTool/Arc-companion`

ARC Raiders © Embark Studios. Unofficial community project.

### V16-Backups und Rückkehr zu V15

Vor dem Wechsel zu V16 ein Backup mit der bisherigen Version erstellen und behalten. V16 liest vorhandene Backups im Format 1 und exportiert Format 2 mit Outpost-Fortschritt. Fehlt das Outpost-Feld in einem alten Backup, bleibt der lokale Outpost-Stand erhalten. V15 kann Format 2 nicht importieren. Ein Rückwechsel der Anwendung allein löscht den lokalen Stand nicht; für eine Wiederherstellung in V15 muss aber ein vor dem Upgrade erstelltes Format-1-Backup verwendet werden.
