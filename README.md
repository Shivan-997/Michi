# Michi

Michi ist eine Reiseplanungs-App für Einzelreisende und Gruppen. Sie soll Reiseplan, Orte, Verkehr und gemeinsame Ausgaben an einem Ort zusammenführen. Der erste Schwerpunkt liegt auf Japan. Das Datenmodell und die Bedienung sollen aber auch Reisen in andere Länder ermöglichen.

Dieses Dokument beschreibt die Produktidee, die fachlichen Anforderungen und den aktuellen Prototyp. Es dient als Grundlage für eine Weiterentwicklung oder einen Neuaufbau. **Der beschriebene Zielzustand ist noch nicht umgesetzt.**

## Funktionsübersicht

| Bereich | Aktueller Prototyp | Geplante Weiterentwicklung |
| --- | --- | --- |
| Reise | Eine lokale Reise mit frei änderbarem Namen und Übersicht | Mehrere Reisen mit Benutzerkonten und Einladungen |
| Reiseplan | Stopps mit Daten und Notizen manuell verwalten und sortieren | Tagesaktivitäten und begründete Vorschläge für die Städtefolge |
| Verkehr | Google-Maps-Verbindungen zwischen Stopps und Hinweise zu japanischen Bahnhöfen | Vergleich aktueller Zug-, Bus- und Nahverkehrsverbindungen, abhängig von verfügbaren Daten |
| Orte | Feste Japan-Auswahl, eigene Orte, Merkliste und Karte für einen Ort mit Koordinaten | Ortssuche, aktuellere Empfehlungen und gemeinsame Ortslisten |
| Kartenlinks | Angaben aus unterstützten vollständigen Google-Maps-Links vorschlagen; kurze Links manuell ergänzen | Kurze Links über einen geeigneten Dienst auflösen, sofern möglich und zulässig |
| Ausgaben | Lokale Ausgaben in JPY gleichmäßig teilen und Salden anzeigen | Gemeinsame Bearbeitung, dokumentierte Ausgleiche und später weitere Währungen |
| Standort | Nicht vorhanden | Eigener Standort auf Abruf für gespeicherte Orte in der Nähe |
| Zusammenarbeit | Keine Synchronisierung; Namen von Mitreisenden dienen nur der lokalen Kostenaufteilung | Berechtigte Mitglieder, Einladungen und geräteübergreifende Speicherung |
| Android | Responsive Browser-App, noch keine APK | Installierbare Android-App mit lokaler Nutzung und Synchronisierung |
| KI und Recherche | Nicht vorhanden | Optionale KI-Aufgaben mit persönlichem Zugang je Benutzer |

Eine detaillierte Beschreibung des tatsächlich implementierten Stands steht in [Abschnitt 8](#8-aktueller-prototyp). Die Anforderungen in den Abschnitten 1 bis 7 und das [Android-Zielbild mit TODOs](#10-zielbild-und-todos-android-synchronisierung-und-ki) beschreiben das gewünschte Produkt und sind keine Zusage, dass diese Funktionen bereits existieren.

## 1. Produktziel

Eine Reisegruppe soll eine Reise gemeinsam vorbereiten und während der Reise nutzen können:

1. Reise anlegen und Mitreisende einladen.
2. Städte, Aufenthalte und Tagesaktivitäten planen.
3. Interessante Orte finden, aus Kartenlinks übernehmen und gemeinsam speichern.
4. Verbindungen zwischen Stopps vergleichen und große Bahnhöfe besser verstehen.
5. Ausgaben erfassen und nachvollziehen, wer wem noch Geld schuldet.

Die App soll auf dem Smartphone gut funktionieren. Ein Desktop-Layout erleichtert die längere Planung. Die Bedienung soll auch ohne technisches Vorwissen verständlich sein.

### Zielgruppen

- Freundesgruppen, Paare und Familien, die gemeinsam reisen und Kosten teilen.
- Reisende, die Japan zum ersten Mal besuchen und Orientierung bei Strecken und Bahnhöfen suchen.
- Personen mit Interessen wie Anime, Manga, Technik, Kultur und Essen.
- Perspektivisch Reisende in anderen Ländern. Japan-spezifische Inhalte dürfen die Nutzung anderswo nicht verhindern.

### Leitprinzipien

- **Gemeinsam statt gerätegebunden:** Änderungen an einer Reise sollen für berechtigte Mitreisende sichtbar sein.
- **Echte Daten statt scheinbarer Sicherheit:** Schätzungen, Vorschläge und veraltete Informationen müssen als solche erkennbar sein.
- **Manuelle Kontrolle:** Automatische Vorschläge bleiben editierbar. Fehlende externe Daten dürfen die manuelle Planung nicht blockieren.
- **Mobile first:** Die wichtigsten Aufgaben sollen mit einer Hand und ohne horizontales Scrollen nutzbar sein.
- **Einfach anfangen:** Zuerst eine verlässliche gemeinsame Reise erstellen. Spätere Funktionen nicht durch unnötig komplexe Architektur vorwegnehmen.

## 2. Umfang und Prioritäten

Die folgende Reihenfolge ist ein Vorschlag für die Produktentwicklung. Sie trennt ein nutzbares erstes gemeinsames Produkt von aufwendigeren Funktionen.

### Erste Version einer gemeinsamen Android-App

- Benutzerkonto, Anmeldung und sichere Zuordnung von Reisen zu Benutzern.
- Reise erstellen, bearbeiten und berechtigte Personen einladen.
- Gemeinsame Speicherung und Synchronisierung über Geräte hinweg.
- Reiseplan mit sortierbaren Aufenthalten, optionalen Daten und Aktivitäten.
- Orte manuell und aus geeigneten Kartenlinks hinzufügen, anzeigen und bearbeiten.
- Kartenansicht mit gespeicherten Orten, soweit Koordinaten vorliegen.
- Auf Abruf den eigenen Standort für Vorschläge aus gespeicherten Orten nutzen und einen externen Routenlink öffnen.
- Ausgaben mit Zahlenden, Beteiligten, Währung und transparenter Aufteilung erfassen.
- Salden und dokumentierte Ausgleichszahlungen anzeigen.
- Fehler, fehlende Berechtigungen und leere Zustände verständlich behandeln.

Ein direkter Link zu einem externen Verkehrsdienst reicht zunächst aus, solange die App klar sagt, dass sie keine eigenen Fahrpläne liefert. Ebenso können erste Empfehlungen redaktionell gepflegt werden. Eine automatische Routenoptimierung ist kein Ersatz für die grundlegenden Funktionen.

### Später oder abhängig von Anbietern

- Aktuelle Zug-, Bus- und Nahverkehrsverbindungen einschließlich Umstiegen und gegebenenfalls Preisen.
- Vergleich und begründete Vorschläge für die Reihenfolge mehrerer Städte.
- Suchbasierte Empfehlungen für Anime, Technik, Restaurants und andere Interessen.
- Vergleich tatsächlicher Reisezeiten und automatische Tagesrouten für mehrere gespeicherte Orte.
- Freiwillige, zeitlich begrenzte Standortfreigabe an Mitreisende, falls dafür Bedarf besteht.
- Detailinformationen zu großen Bahnhöfen und geeigneten Ausgängen oder Umstiegen.
- Erweiterte Kostenaufteilung, mehrere Währungen und Wechselkurse.
- Erweiterte Offline-Funktionen über die zwischengespeicherten Reisedaten hinaus, Benachrichtigungen oder Kalenderintegration, sofern ein konkreter Bedarf besteht.

## 3. Fachliche Anforderungen

### 3.1 Reisen und Zusammenarbeit

Eine Reise besitzt mindestens einen Namen und ihre Mitglieder. Reiseziel und Reisezeitraum sind optional, damit eine Gruppe auch früh mit der Planung beginnen kann.

- Berechtigte Personen können eine Reise anlegen, umbenennen und öffnen.
- Eine Person kann weitere Personen über einen sicheren Einladungsablauf hinzufügen. Ein unberechtigter Benutzer darf aus einem Link allein keinen Zugriff auf Reisedaten erhalten.
- Alle berechtigten Mitglieder sehen denselben gespeicherten Reiseplan, dieselben Orte und Ausgaben.
- Änderungen müssen nach erneutem Laden und auf einem zweiten angemeldeten Gerät erhalten bleiben.
- Die Oberfläche zeigt an, ob eine Änderung gespeichert wurde oder fehlgeschlagen ist. Ein lokaler Entwurf darf nicht als synchronisiert erscheinen.
- Der erste gemeinsame Stand kann mit zwei Rollen beginnen: Eigentümer und Mitglied. Wer Reisen löschen, Einladungen verwalten oder Mitglieder entfernen darf, muss vor der Implementierung festgelegt und serverseitig durchgesetzt werden.
- Bereits erfasste Ausgaben dürfen ihre historische Zuordnung nicht verlieren, wenn ein Mitglied die Reise verlässt. Das genaue Verhalten beim Entfernen ist vor Umsetzung festzulegen.

### 3.2 Reiseplan und Städtefolge

Der Reiseplan stellt Stopps in einer selbst gewählten Reihenfolge dar. Ein Stopp kann eine Stadt, eine Region oder ein anderer Aufenthaltsort sein.

- Stopps anlegen, umbenennen, bearbeiten, verschieben und entfernen.
- Pro Stopp optional Anreise, Abreise und Notizen hinterlegen. Die Abreise darf nicht vor der Anreise liegen.
- Aktivitäten können einem Datum und optional einem gespeicherten Ort oder Stopp zugeordnet werden. Eine Aktivität braucht mindestens einen Titel; Uhrzeit und Notizen sind optional.
- Die App zeigt übersichtlich, an welchem Tag und an welchem Ort sich die Gruppe aufhält. Überschneidungen oder ungeklärte Zeiträume müssen nachvollziehbar sein; eine automatische Konfliktlösung ist nicht Voraussetzung.
- Die Gruppe kann die Reihenfolge manuell festlegen. Ein späterer Vorschlag für die Städtefolge muss verwendete Kriterien nennen, etwa Reisezeit, Kosten oder Anzahl der Umstiege.
- Kein Vorschlag darf als „beste Route“ ausgegeben werden, ohne Datenquelle, Kriterien und erkennbare Grenzen. Fehlende Verkehrsdaten müssen sichtbar bleiben.
- Reisezeiten und Daten dürfen nicht stillschweigend zwischen Zeitzonen verschoben werden. Für datumsbezogene Aufenthalte und Aktivitäten mit Uhrzeit müssen lokale Zeit und relevante Zeitzone fachlich unterschieden werden.

**Beispiel:** Eine Gruppe plant Tokio vom 1. bis 5. April und danach Kyoto. Sie kann ein Museum für den 3. April eintragen und die Reihenfolge später ändern. Ein externer Verbindungslink darf eine manuelle Planung ergänzen, ersetzt aber keine gespeicherte Reiseplanung.

### 3.3 Orte, Karte und Kartenlinks

Ein gespeicherter Ort gehört zu einer Reise. Er besitzt einen Namen und kann Adresse, Koordinaten, Kategorie, Notiz, Quelllink und weitere Anbieterinformationen enthalten.

- Orte manuell anlegen, bearbeiten und entfernen.
- Orte in einer Liste anzeigen und nach Kategorie oder Name auffindbar machen.
- Orte mit bekannten Koordinaten als Marker auf einer Karte anzeigen. Bei fehlenden Koordinaten bleibt der Ort in der Liste nutzbar; die App darf keine Position erfinden.
- Ein gespeicherter Ort kann mit einer Aktivität verbunden werden. Vor dem Löschen eines verwendeten Ortes muss festgelegt sein, ob die Zuordnung entfernt oder eine Kopie der Angaben erhalten bleibt.
- Ein Google-Maps-Link soll als Ausgangspunkt für einen eigenen Ort dienen. Die App übernimmt Name, Adresse, Koordinaten und Kategorie nur, soweit sie diese zuverlässig erhält. Sie zeigt die übernommenen Angaben vor dem Speichern zur Korrektur an.
- Die App soll auch gängige kurze Google-Maps-Freigabelinks berücksichtigen. Falls deren Auflösung oder die Ermittlung von Ortsdaten nicht möglich oder nicht erlaubt ist, erklärt die Oberfläche den Grund und erlaubt manuelle Eingaben. Sie darf keine Metadaten vortäuschen.
- Den Original-Link auf Wunsch behalten und sicher öffnen. URL-Eingaben und Weiterleitungen sind nicht vertrauenswürdig.
- Kategorien wie Anime, Tech, Essen und Kultur sind ein Anfang. „Sonstiges“ und manuelle Korrektur sind nötig, weil Namen allein keine verlässliche Klassifikation liefern. Die Kategorien dürfen nicht auf Japan beschränkt sein.

**Wichtig für die Umsetzung:** Ein Kartenlink enthält nicht zwangsläufig einen Namen, eine Kategorie oder die exakten Koordinaten eines Ortes. Ein Kartenausschnitt ist nicht automatisch die Position des gesuchten Geschäfts. Das Auflösen kurzer Links und der Abruf von Metadaten benötigen gegebenenfalls einen geeigneten Dienst oder Server. Anbieterbedingungen, Datenschutz, Kosten, Quoten und Datenaufbewahrung müssen vor der Auswahl geklärt werden. Nicht von unkontrolliertem Scraping oder einem frei nutzbaren Proxy ausgehen.

### 3.4 Entdecken und Empfehlungen

Die App soll bei der Suche nach geeigneten Orten helfen, zunächst insbesondere in Japan:

- Anime und Manga, etwa Geschäfte, Museen und passende Viertel.
- Technik und Games, etwa Elektronikgeschäfte oder Ausstellungen.
- Restaurants, Cafés, Märkte und lokale Spezialitäten.
- Kultur und Sehenswürdigkeiten.

Eine Empfehlung braucht mindestens einen Namen, einen Ortsbezug und eine nachvollziehbare Quelle. Nutzer sollen sie in ihre Reise übernehmen können. Bei Live-Daten sollen, soweit verfügbar, Aktualisierungszeitpunkt und relevante Hinweise zu Öffnungszeiten, Reservierung oder Preis angezeigt werden. Fehlende oder alte Angaben müssen erkennbar sein.

„Beste Orte“ sind abhängig von Interessen, Budget, Standort, Öffnungszeiten und Reisezeit. Eine erste Version darf kuratierte Vorschläge zeigen, soll sie aber nicht als vollständige oder objektiv beste Auswahl ausgeben. Bewertungen, Bilder und Öffnungszeiten dürfen nur gemäß den Bedingungen des jeweiligen Datenanbieters verwendet werden.

### 3.5 Verkehr und Orientierung in Japan

Reisende sollen verstehen, wie sie zwischen gespeicherten Stopps und innerhalb einer Stadt reisen können.

- Zwischen zwei Stopps mindestens eine Verbindungssuche bei einem geeigneten externen Anbieter öffnen können.
- Bei einer späteren Integration Start, Ziel, Reisedatum und Uhrzeit berücksichtigen. Verfügbare Ergebnisse sollen Verkehrsmittel, Abfahrts- und Ankunftszeit, Dauer, Umstiege und Datenquelle zeigen. Preise nur anzeigen, wenn die Quelle sie verlässlich liefert.
- Aktualität, Zeitzone, Einschränkungen und mögliche Ausfälle sichtbar machen. Bei fehlenden Daten eine externe Suche und manuelle Planung anbieten.
- Große Bahnhöfe wie Tokyo, Shinjuku, Kyoto und Shin-Osaka sollen mit verständlichen Orientierungshinweisen auffindbar sein. Beispiel: Shinkansen halten in Shin-Osaka, während Osaka Station ein eigener Bahnhof ist.
- Bahnsteige, Ausgänge und Fußwege innerhalb eines Bahnhofs nur dann als konkrete Navigation anzeigen, wenn ein geeigneter, aktueller Datenbestand vorliegt. Redaktionelle Hinweise sind als solche zu kennzeichnen.
- Anbieterabdeckung für japanische Bahn-, Bus- und Nahverkehrsdaten vor einer verbindlichen Architekturentscheidung prüfen. Nicht annehmen, dass eine einzelne API alle Betreiber, Tarife und Echtzeitdaten abdeckt.

### 3.6 Ausgaben und Ausgleich

Die App soll gemeinsame Ausgaben ähnlich einer einfachen Kostenaufteilung verwalten, ohne selbst Zahlungen abzuwickeln.

Eine Ausgabe enthält mindestens:

- Beschreibung und positiven Betrag.
- Währung.
- Die Person, die bezahlt hat.
- Die beteiligten Personen und ihre jeweiligen Anteile.
- Erfassungszeitpunkt; das tatsächliche Ausgabedatum kann separat gespeichert werden.

Fachliche Regeln:

1. Eine Ausgabe gehört zu genau einer Reise. Nur berechtigte Mitglieder dürfen sie sehen oder ändern.
2. Die zahlende Person muss nicht selbst zu den Beteiligten gehören.
3. Die Summe aller Anteile muss dem Ausgabenbetrag entsprechen. Die Beteiligten und ihre Anteile werden pro Ausgabe gespeichert; später hinzugefügte Personen erhalten keine rückwirkenden Anteile.
4. Für den ersten gemeinsamen Stand reicht eine gleichmäßige Aufteilung. Feste oder prozentuale Anteile können später folgen.
5. Beträge werden in ganzzahligen kleinsten Währungseinheiten oder einem geeigneten exakten Dezimalformat verarbeitet, nicht mit unkontrollierter Fließkommaarithmetik. Die Anzahl der Nachkommastellen hängt von der Währung ab; JPY hat üblicherweise keine.
6. Rundungsreste müssen vollständig und deterministisch verteilt werden. Die verwendete Reihenfolge muss stabil und nachvollziehbar sein.
7. Ein positiver Saldo bedeutet „bekommt insgesamt zurück“, ein negativer Saldo „schuldet insgesamt“. Für jede Währung ergibt die Summe aller Salden null.
8. Ein Ausgleichsvorschlag nennt Zahlende, Empfangende und Betrag. Ein Vorschlag ist noch keine Zahlung. Ein tatsächlich erfolgter Ausgleich muss als eigene Transaktion erfasst werden und Salden entsprechend verändern.
9. Unterschiedliche Währungen zunächst getrennt ausweisen. Keine Beträge verschiedener Währungen ohne ausdrücklich definierten Wechselkurs und Rundungsregeln addieren.
10. Änderungen und Löschungen müssen Salden konsistent neu berechnen. Bei Konflikten oder bereits dokumentierten Ausgleichen muss die App verhindern, dass ein veralteter Stand unbemerkt überschrieben wird.

**Rechenbeispiel:** Du bezahlst 1.001 JPY für dich und Alex. Bei Verteilung des einzelnen Rest-Yen an dich trägt Du 501 JPY und Alex 500 JPY. Dein Saldo beträgt +500 JPY, Alex' Saldo −500 JPY. Nachdem Alex eine Ausgleichszahlung von 500 JPY an dich dokumentiert hat, stehen beide Salden bei null.

### 3.7 Standortbezogene Vorschläge: Was kann ich jetzt unternehmen?

Die App soll den eigenen Standort auf Abruf mit gespeicherten Orten verbinden. Zunächst dient der Standort nur den persönlichen Vorschlägen und wird nicht automatisch mit Mitreisenden geteilt. Diese Funktion ist für die erste gemeinsame Android-App vorgesehen und im bestehenden Prototyp noch nicht umgesetzt.

Der erste Ablauf:

1. Die Person öffnet „In meiner Nähe“ und gibt ihren Standort für diese Anfrage frei oder wählt einen Startpunkt manuell auf der Karte.
2. Die App zeigt gespeicherte Orte mit bekannten Koordinaten in der Umgebung. Sie kennzeichnet Entfernungen als Luftlinie. Orte ohne Koordinaten bleiben in der Merkliste sichtbar und werden nicht mit erfundener Entfernung einsortiert.
3. Die Person öffnet für einen ausgewählten Ort eine Verbindung bei einem externen Anbieter. Falls dafür Startpunkt oder Standort übermittelt werden, macht die App dies vor dem Öffnen erkennbar.
4. Wo verlässliche Daten bereits vorliegen, kann die App weitere Angaben wie Öffnungszeiten zeigen. Fehlende Angaben bleiben als unbekannt erkennbar.

Eine spätere Version kann mit geeigneten Verkehrsdaten tatsächliche Reisezeiten vergleichen und verfügbare Zeit, Interessen und geplante Termine berücksichtigen. Sie kann eine Route mit mehreren Stopps vorschlagen, deren Auswahl und Reihenfolge die Person ändern kann.

**Fachliche Grenzen:** Luftlinie, Gehzeit und Fahrzeit mit öffentlichen Verkehrsmitteln sind unterschiedliche Größen. Ohne geeignete Verkehrsdaten darf die App eine Luftlinienentfernung nicht als kürzeste Reisezeit oder optimale Route ausgeben. Öffnungszeiten, Reservierungen und Fahrplandaten können fehlen oder veraltet sein. In großen Bahnhöfen kann GPS ungenau sein; die App darf daraus keine zuverlässige Indoor-Navigation ableiten. Bei fehlender Standortfreigabe oder Datenquelle bleibt die manuelle Auswahl möglich.

**Standort und Privatsphäre:** Standortzugriff ist freiwillig, wird verständlich erklärt und erst bei Nutzung der Funktion angefragt. In der ersten Version gibt es keine Standortverfolgung im Hintergrund und keine automatische Speicherung des Standortverlaufs. Die App verwendet den Standort nur für den gewählten Zweck und so kurz wie nötig. Falls ein externer Dienst den Standort für eine Verbindung benötigt, muss das erkennbar sein. Eine Standortfreigabe an Mitreisende ist eine getrennte, spätere Funktion: Sie darf nur nach ausdrücklicher Zustimmung erfolgen und muss zeitlich begrenzt sowie jederzeit abschaltbar sein. Ein Webbrowser benötigt für Geolocation in der Regel HTTPS und die Erlaubnis der Person.

## 4. Fachliches Datenmodell

Dies ist ein logisches Modell, kein vorgeschriebenes Datenbankschema. IDs sollen stabil sein; Personen dürfen nicht allein über einen Anzeigenamen identifiziert werden.

| Objekt | Wichtige Informationen | Beziehung |
| --- | --- | --- |
| Benutzer | ID, Anzeigename, für die Anmeldung notwendige Daten | Kann mehreren Reisen angehören. |
| Reise | ID, Name, optional Ziel und Zeitraum | Hat mehrere Mitglieder, Stopps, Orte und Ausgaben. |
| Reisemitglied | ID, Reise, Benutzer oder eingeladene Person, Rolle und Status | Verknüpft Person und Reise; historische Bezüge müssen erhalten bleiben. |
| Einladung | Reise, Einladungsstatus, Ablaufzeit und sicherer Einladungsnachweis | Gewährt erst nach erfolgreicher Annahme Zugriff gemäß Rolle. |
| Stopp | Reise, Name, Reihenfolge, optionale An- und Abreise, Notiz | Gehört zu einer Reise und kann Aktivitäten enthalten. |
| Aktivität | Reise, Titel, Datum, optional Uhrzeit, Zeitzone, Notiz | Kann einem Stopp und einem gespeicherten Ort zugeordnet sein. |
| Ort | Reise, Name, optionale Adresse und Koordinaten, Kategorie, Notiz, Quelllink | Kann in Aktivitäten verwendet werden. |
| Ausgabe | Reise, Beschreibung, Betrag, Währung, Zahlender, Ausgabedatum | Hat mindestens einen gespeicherten Anteil. |
| Ausgabenanteil | Ausgabe, beteiligtes Reisemitglied, exakter Betrag | Summe der Anteile entspricht dem Ausgabenbetrag. |
| Ausgleich | Reise, zahlendes und empfangendes Mitglied, Betrag, Währung, Datum | Dokumentiert einen erfolgten Ausgleich; ist keine Ausgabe. |

Für externe Daten können Anbieterkennung, Quelle, Abrufzeit und gegebenenfalls erlaubte Speicherdauer erforderlich sein. Reiseplan und Finanzen müssen auch dann verständlich bleiben, wenn ein externer Anbieter vorübergehend ausfällt.

## 5. Oberfläche und Bedienung

Die vorhandene Gliederung kann als Ausgangspunkt dienen:

- **Übersicht:** nächste Stopps, wichtige Aktivitäten, gespeicherte Orte und Kostenüberblick.
- **Reiseplan:** Stopps, Termine, Aktivitäten und Verbindungen.
- **Orte entdecken:** Suche, Empfehlungen, Merkliste und Karte.
- **Ausgaben:** Ausgabenliste, Beteiligte, Salden und Ausgleiche.

Eine neue Umsetzung muss nicht pixelgenau dem Prototyp entsprechen. Sie soll übersichtlich, modern und auf kleinen Bildschirmen gut bedienbar sein. Dazu gehören ausreichend große Touch-Ziele, lesbare Kontraste, erkennbare Fokuszustände, Tastaturbedienung, beschriftete Formularfelder und verständliche Fehlermeldungen. Karten dürfen nicht der einzige Zugang zu Ortsinformationen sein.

Die Oberfläche startet auf Deutsch. Mehrsprachigkeit ist sinnvoll, aber Umfang und Priorität sind noch offen. Fachliche Daten dürfen nicht voraussetzen, dass jede Reise in Japan stattfindet.

## 6. Technische Leitplanken für einen Neuaufbau

Für die Android-App sind Capacitor zur Wiederverwendung des bestehenden Web-Frontends sowie Firebase Authentication und Cloud Firestore als gemeinsamer Datendienst vorgeschlagen. Die endgültige Auswahl und Konfiguration sind noch nicht umgesetzt. Eine gemeinsame App benötigt dauerhafte serverseitige Speicherung, Benutzeridentität und eine serverseitige Prüfung der Berechtigungen. Ein zusätzlicher Backend-Dienst kommt nur für Funktionen hinzu, die ihn benötigen, etwa geschützte KI-Aufträge oder zulässige serverseitige Linkverarbeitung. Externe Dienste sollen austauschbar bleiben, ohne vorsorglich ein großes Plugin-System zu bauen.

- **Zugriffsschutz:** Reisezugehörigkeit und Rollen bei jedem relevanten Lese- und Schreibzugriff serverseitig prüfen. Datenbankregeln müssen dieselbe Grenze absichern.
- **Einladungen:** Zeitlich begrenzte, schwer zu erratende Einladungen verwenden. Einladungen, Mitgliedschaft und Zugriffsentzug müssen zusammenpassen.
- **Validierung:** Eingaben im Client für die Bedienung und auf dem Server für die Verlässlichkeit prüfen. Externe Texte und Links sicher behandeln.
- **Linkverarbeitung:** Wenn ein Server fremde URLs abruft oder Weiterleitungen auflöst, braucht er Schutz vor SSRF: zulässige Ziele einschränken, private und interne Netzwerkadressen blockieren, Ziele nach jeder Weiterleitung erneut prüfen sowie Zeit, Größe und Anzahl der Weiterleitungen begrenzen. Zugriffsdaten und API-Schlüssel gehören nicht ins öffentliche Frontend oder Repository.
- **Nebenläufigkeit:** Gleichzeitige Änderungen dürfen nicht unbemerkt verloren gehen. Eine einfache Versionsprüfung oder eine andere nachvollziehbare Konfliktbehandlung genügt für den Anfang.
- **Datenschutz:** Nur benötigte Daten erfassen, Zugriff begrenzen und Lösch- sowie Exportmöglichkeiten planen. Welche persönlichen Daten, Standortdaten oder Einladungsdaten gespeichert und an Dritte übertragen werden, muss vor dem Produktivbetrieb geklärt werden.
- **Betrieb:** Backups und Wiederherstellung testen, Fehler protokollieren und Anbieterlimits beobachten. Logs dürfen keine Zugangsdaten oder unnötigen persönlichen Inhalte enthalten.
- **Externe Dienste:** Preise, Quoten, Nutzungsbedingungen, Caching-Regeln, Quellenangaben, Datenschutz und Ausfallverhalten vor Integration prüfen. Die bestehende GitHub-Pages-Bereitstellung allein kann keinen eigenen Backend-Endpunkt ausführen.
- **Deployment:** Entwicklungs- und Produktivumgebung trennen. Datenbankschema-Änderungen versionieren und mit einem Rückweg oder Wiederherstellungsplan versehen.

## 7. Abnahmeszenarien für die gemeinsame App

Diese Szenarien beschreiben den Zielzustand, nicht den aktuellen Prototyp.

1. **Gemeinsame Reise:** Person A legt eine Reise an und lädt Person B ein. Nach Annahme sieht B die Reise auf einem anderen Gerät. Person C ohne Berechtigung erhält weder Reiseplan noch Ausgaben.
2. **Reiseplan:** A legt Tokio und Kyoto mit Daten an und verschiebt Kyoto vor Tokio. Nach erneutem Laden sieht B dieselbe Reihenfolge und dieselben Daten. Eine Abreise vor der Anreise wird abgelehnt.
3. **Ort aus Link:** B fügt einen unterstützten Kartenlink ein, prüft Name und Kategorie und speichert. A sieht den Ort. Sind Koordinaten vorhanden, erscheint der Marker; andernfalls bleibt der Ort ohne erfundene Position nutzbar.
4. **Kurzer oder nicht auflösbarer Link:** Die App meldet die Grenze verständlich. B kann den Original-Link und die Ortsangaben trotzdem manuell speichern.
5. **Ausgaben:** A erfasst die Ausgabe über 1.001 JPY aus dem Beispiel oben. Beide sehen +500 beziehungsweise −500 JPY. Ein dokumentierter Ausgleich über 500 JPY setzt beide Salden auf null.
6. **Mitglied später hinzugefügt:** Eine dritte Person tritt nach einer Ausgabe bei. Ihre Beteiligung an der bestehenden Ausgabe bleibt unverändert null, bis ein berechtigtes Mitglied die Ausgabe ausdrücklich ändert.
7. **Fremdwährung:** Eine Ausgabe in EUR verändert JPY-Salden nicht. Die Oberfläche addiert die Währungen nicht stillschweigend.
8. **Externer Ausfall:** Fällt ein Karten- oder Verkehrsdienst aus, bleiben gespeicherte Reisedaten erreichbar. Die App zeigt den Fehler und, wo möglich, einen externen Link oder eine manuelle Alternative.
9. **Kleine Bildschirme:** Reiseplan, Ortsformular und Ausgaben sind auf einem schmalen Smartphone ohne horizontales Scrollen bedienbar. Wichtige Aktionen und Fehlermeldungen sind auch per Tastatur erreichbar.
10. **Standortvorschlag:** Eine Person gibt ihren Standort für „In meiner Nähe“ frei und sieht gespeicherte Orte mit bekannten Koordinaten und Luftlinienentfernung. Bei verweigerter Freigabe kann sie einen Startpunkt manuell wählen. Sie kann einen externen Routenlink öffnen und erkennt vorher, wenn dabei der Startpunkt übermittelt wird. Eine Luftlinienentfernung wird nicht als ÖPNV-Fahrzeit dargestellt; der Standort wird nicht mit der Gruppe geteilt oder im Hintergrund verfolgt.

Automatisierte Tests sollten mindestens Berechtigungen, Einladungen, Rundung und Salden, Speicherung, Linkverarbeitung, fehlerhafte externe Antworten und Konflikte bei gleichzeitiger Bearbeitung abdecken. Zusätzlich sind echte Browser- und Mobiltests nötig.

## 8. Aktueller Prototyp

Der Stand in diesem Repository ist eine statische Browser-App ohne Framework und ohne Backend. Er dient zur Erprobung von Oberfläche und Grundidee. Die folgenden Funktionen sind im Code vorhanden; Zielvorstellungen stehen getrennt davon in Abschnitt 3.

### Übersicht und Bedienung

- Die Oberfläche ist auf Deutsch und passt sich an Desktop und Smartphone an. Auf großen Bildschirmen befindet sich die Navigation oben, auf kleinen unten.
- Es gibt vier Bereiche: **Übersicht**, **Reiseplan**, **Orte entdecken** und **Ausgaben**. Die Bereiche sind auch über URL-Fragmente wie `#itinerary` erreichbar.
- Auf der Übersicht stehen Reisename, Anzahl der Stopps, Anzahl der gespeicherten Orte und Summe der erfassten Ausgaben. Links führen zu den jeweiligen Bereichen.
- Der Reisename lässt sich über die Schaltfläche in der Kopfzeile ändern. Der Prototyp verwaltet eine Reise pro Browserspeicher, nicht mehrere unabhängige Reisen.
- Ein neuer Browserspeicher startet mit „Japan-Abenteuer“, den Stopps Tokio, Kyoto und Osaka sowie zwei vorgemerkten Orten: Akihabara und Nishiki-Markt. Diese Angaben sind Beispiele und lassen sich entfernen oder ändern, soweit die jeweilige Funktion dies unterstützt.

### Reiseplan und Verkehr

- Stopps anlegen und über „Bearbeiten“ ändern, verschieben oder entfernen. Ein Stopp enthält einen Namen sowie optional Anreise, Abreise und eine Notiz.
- Ein Abreisedatum setzt ein Anreisedatum voraus und darf nicht davor liegen. Ein Tageskalender für einzelne Aktivitäten ist noch nicht vorhanden.
- Zwischen benachbarten Stopps öffnet ein Link Google Maps mit den Namen der Stopps als Start und Ziel sowie „öffentliche Verkehrsmittel“ als Verkehrsmittel. Die gespeicherten Reisedaten werden dabei nicht an die Suche übergeben.
- Für Tokyo Station, Shinjuku Station, Kyoto Station und Shin-Osaka Station gibt es kurze Orientierungshinweise und externe Kartenlinks. Die Hinweise sind fest hinterlegt und keine aktuelle Bahnhofsnavigation.
- Die Reihenfolge wird manuell festgelegt. Die App berechnet weder die optimale Städtefolge noch eigene Fahrzeiten, Preise, Fahrpläne oder Live-Verbindungen.

### Orte entdecken und speichern

- Die App enthält neun fest hinterlegte Japan-Vorschläge aus den Kategorien Anime, Tech, Essen und Kultur. Dazu gehören beispielsweise Nakano Broadway, teamLab Borderless, Fushimi Inari-Taisha und Dotonbori.
- Kategorie-Schaltflächen filtern diese Vorschläge. Eine freie Orts- oder Restaurant-Suche ist nicht integriert; die Merkliste wird durch die Kategorie-Schaltflächen nicht gefiltert.
- Vorschläge können in der Merkliste gespeichert und wieder entfernt werden. Von einem Vorschlag aus lässt sich eine Google-Maps-Suche öffnen.
- Eigene Orte können mit Namen, optionalem Link, Stadt oder Adresse und Kategorie angelegt werden. Ohne Link ist eine Stadt oder Adresse erforderlich. Nach dem Speichern lassen sich eigene Orte derzeit nur entfernen und neu anlegen, nicht bearbeiten.
- Die Merkliste und die Kartenvorschau stehen vor den Empfehlungen. Die Merkliste zeigt Name, Stadt oder Adresse und Kategorie. Bei mehreren gespeicherten Orten wählt man einen Ort für die Kartenvorschau aus. Eine gleichzeitige Darstellung aller Marker gibt es nicht.
- Für einen Ort mit bekannten Koordinaten zeigt die App einen Marker in einer eingebetteten OpenStreetMap-Karte. Ohne Koordinaten bleibt der Ort in der Liste und kann über seinen Original-Link oder eine externe Google-Maps-Suche geöffnet werden. Eigene Koordinaten lassen sich derzeit nicht manuell eingeben.
- Empfehlungen, Öffnungszeiten und Reservierungen werden nicht live geprüft. Die fest hinterlegten Vorschläge sind keine vollständige oder automatisch bewertete Auswahl.

### Eigene Orte aus Kartenlinks

1. Unter **Orte entdecken → Eigener Ort** einen Link einfügen.
2. Bei unterstützten vollständigen Google-Maps-Links liest die App verfügbare Angaben aus dem Link selbst. Je nach Link können das Name, Adresstext und Koordinaten sein.
3. Anhand einfacher Schlüsselwörter schlägt sie gegebenenfalls Anime, Tech, Essen oder Kultur vor; sonst bleibt die Kategorie „Sonstiges“. Die Angaben können vor dem Speichern korrigiert werden.
4. Die App speichert den Original-Link und öffnet ihn bei Bedarf erneut. Koordinaten aus einem bloßen Kartenausschnitt werden nicht als exakte Ortsposition übernommen.

Kurze Links wie `maps.app.goo.gl` und `goo.gl/maps` werden nicht aufgelöst. Sie können gespeichert werden, aber Name und Kategorie müssen manuell ergänzt werden. Andere HTTP- oder HTTPS-Links lassen sich ebenfalls speichern; Ortsdaten liest die App daraus nicht aus. Ein Link allein garantiert keine vollständigen oder korrekten Ortsinformationen.

### Mitreisende und Ausgaben

- Die lokale Personenliste startet mit „Du“. Weitere Namen können hinzugefügt werden; gleiche Namen werden unabhängig von Groß- und Kleinschreibung abgelehnt. Namen lassen sich aktuell nicht bearbeiten oder entfernen und entsprechen keinen Benutzerkonten.
- Eine Ausgabe besteht aus Beschreibung, Betrag, zahlender Person und ausgewählten Beteiligten. Zulässig sind ganze Beträge von 1 bis 1.000.000.000 JPY; andere Währungen und Nachkommastellen stehen nicht zur Verfügung.
- Die zahlende Person muss nicht zu den Beteiligten gehören. Mindestens eine Person muss ausgewählt sein. Neue Personen werden nicht automatisch an bereits gespeicherten Ausgaben beteiligt.
- Die App teilt den Betrag gleichmäßig auf. Verbleibende einzelne Yen verteilt sie in der angezeigten Reihenfolge der ausgewählten Beteiligten.
- Die Ausgabenliste zeigt die Gesamtsumme und die einzelnen Einträge. Ausgaben lassen sich löschen, aber nicht bearbeiten; sie besitzen derzeit kein erfasstes Ausgabedatum.
- Unter **So steht ihr da** zeigt ein positiver Saldo, dass die Person insgesamt Geld zurückbekommt; ein negativer Saldo zeigt eine Schuld gegenüber der Gruppe. Die App zeigt weder konkrete Zahlungsvorschläge noch dokumentiert oder veranlasst sie Ausgleichszahlungen.

### Speicherung, Datenschutz und externe Dienste

- Reise, Stopps, Orte, Personen und Ausgaben speichert der Browser lokal unter `michi-trip-v1`. Nach erneutem Laden im selben Browser und Ursprung sind gespeicherte Änderungen weiterhin vorhanden, sofern der Browserspeicher verfügbar ist.
- Ein anderer Browser, ein anderes Gerät oder ein anderer Ursprung, etwa ein anderer Port oder die GitHub-Pages-Adresse, erhält nicht automatisch dieselben Daten. Gelöschte Browserdaten sind ohne eigene Sicherung verloren. Export und Import sind nicht eingebaut.
- Michi besitzt im Prototyp keinen eigenen Server zur Datenspeicherung. Beim Laden externer Ressourcen können Anbieter jedoch technische Verbindungsdaten erhalten: Schriftarten kommen von Google Fonts, das Titelbild von Unsplash und die Kartenvorschau von OpenStreetMap. Externe Google-Maps-Links übergeben die für die Suche verwendeten Ortsangaben an Google Maps.
- Bei einem Speicherfehler zeigt die App eine Meldung. Die gerade angezeigten Änderungen sind dann nicht als dauerhaft gespeichert anzusehen.

### Noch nicht vorhanden

Android-APK, Anmeldung, Backend, Datenbank, Einladungen, geräteübergreifende Synchronisierung, gemeinsames Bearbeiten, Aktivitäten pro Tag, Standortzugriff und ortsabhängige Vorschläge, echte Verkehrsintegration, aktuelle Empfehlungssuche, automatische Routenoptimierung, dokumentierte Ausgleichszahlungen und KI-Funktionen. Auch die oben beschriebenen Rollen, Sicherheits- und Betriebsanforderungen sind Zielzustand, keine Eigenschaften des Prototyps.

### Dateien

- `index.html`: Grundgerüst und Navigation.
- `styles.css`: Gestaltung und responsive Layouts.
- `app.js`: Ansichten, lokaler Zustand, Reiseplan, Orte und Ausgaben.
- `place-links.js`: Verarbeitung unterstützter Kartenlinks.
- `tests/place-links.test.js`: Tests für die Linkverarbeitung.
- `.github/workflows/deploy.yml`: Bereitstellung des statischen Prototyps über GitHub Pages.

### Lokal starten und testen

Voraussetzungen: ein moderner Browser; für den Testlauf zusätzlich Node.js.

```sh
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Alternativ kann `index.html` direkt im Browser geöffnet werden. Für externe Karten und Links ist Internet nötig.

```sh
node --test tests/place-links.test.js
```

Für GitHub Pages unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** wählen. Der Workflow veröffentlicht Änderungen auf `main`; eine Datenbank oder ein Backend wird dadurch nicht bereitgestellt.

### Übergang vom Prototyp

Vor einem Neuaufbau vorhandene Nutzerdaten berücksichtigen. Das aktuelle lokale Objekt enthält `tripName`, `cities`, `places`, `people` und `expenses`. Personen werden dort über Namen statt stabiler IDs referenziert; Ausgaben speichern Betrag, zahlende Person und Beteiligte. Diese Struktur reicht für eine gemeinsame App nicht unverändert aus.

Eine mögliche Migration sollte einen ausdrücklich gestarteten Import anbieten, Daten vor dem Überschreiben sichern, Namen und historische Ausgaben nachvollziehbar auf neue Mitglieds-IDs abbilden und bestehende lokale Daten bis zur bestätigten Übernahme erhalten. Es gibt derzeit keine eingebaute Export- oder Importfunktion. Keine lokalen Daten automatisch löschen oder stillschweigend in ein Benutzerkonto hochladen.

## 9. Offene Produktentscheidungen

Vor oder während der Umsetzung mit dem Produkteigentümer klären:

1. Welche Funktionen gehören verbindlich in die erste gemeinsame Version, insbesondere Aktivitäten und Ausgleichszahlungen?
2. Wie melden sich Nutzer an, und wie werden Einladungen angenommen oder widerrufen?
3. Welche Rechte haben Eigentümer und Mitglieder? Was geschieht beim Entfernen einer Person oder beim Löschen einer Reise?
4. Sollen Personen ohne eigenes Konto zunächst als Gäste oder nur als lokale Platzhalter für Ausgaben existieren?
5. Welche Karten-, Orts- und Verkehrsquellen bieten passende Japan-Abdeckung, rechtlich zulässige Nutzung und tragbare Kosten? Welche kurzen Links lassen sich damit tatsächlich auflösen?
6. Welche Kriterien und Daten sollen eine spätere Städtefolge oder Verbindung zu einem guten Vorschlag machen?
7. Welche Währungen, Aufteilungsarten und Regeln für nachträgliche Änderungen werden zuerst benötigt?
8. Wie werden bestehende lokale Daten exportiert und einer neuen Reise zugeordnet?
9. Welche Sprachen, Datenschutzanforderungen, Hosting-Region und welches Budget gelten für den Produktivbetrieb?
10. Welche Kriterien und Datenquellen sollen spätere persönliche Vorschläge berücksichtigen? Besteht Bedarf für die getrennte, freiwillige und zeitlich begrenzte Standortfreigabe innerhalb der Gruppe?

## 10. Zielbild und TODOs: Android, Synchronisierung und KI

Dieser Abschnitt ist ein Arbeitsauftrag für die spätere Entwicklung. **Alle Punkte sind geplant, nicht implementiert.** Der vorhandene Browser-Prototyp und seine Daten bleiben bis zu einer ausdrücklich bestätigten Migration erhalten. Aufgaben schrittweise umsetzen und nach jedem Abschnitt testen; keine Zugangsdaten, Firebase-Projekte oder kostenpflichtigen Dienste ohne Entscheidung des Produkteigentümers anlegen.

### Zielarchitektur

1. **Android-App:** Die vorhandene Oberfläche soll nach Möglichkeit mit Capacitor als installierbare APK weiterverwendet werden. Android steht zunächst im Vordergrund; ein vollständiger Kotlin-Neubau ist nicht Voraussetzung.
2. **Lokale Nutzung und Synchronisierung:** Firebase Authentication und Cloud Firestore sind die bevorzugte Ausgangsbasis. Angemeldete Reisemitglieder sollen freigegebene Reisedaten lokal nutzen und bei bestehender Verbindung synchronisieren können.
3. **Optionale KI:** Jeder Benutzer, der KI nutzen möchte, richtet seinen eigenen unterstützten KI-Zugang ein und trägt die Kosten seines Anbieters. Reiseplanung und Synchronisierung dürfen keinen KI-Zugang voraussetzen.
4. **Backend nur bei Bedarf:** Für KI-Aufträge oder Recherche kann ein abgesicherter Backend-Dienst erforderlich sein. Firebase als Datenbank allein ist kein KI-Agent und löst keine Recherche aus.

Die vorhandene GitHub-Pages-Webversion bleibt zunächst als Prototyp erhalten. Ob sie später parallel zur Android-App weiterentwickelt wird, ist offen.

### TODO A: APK und bestehende App

- [ ] Prüfen, wie sich das bestehende HTML, CSS und JavaScript mit Capacitor übernehmen lassen. Bestehende Navigation, Reiseplanung, Orte und Ausgaben erhalten; kein vollständiger Neubau ohne Begründung.
- [ ] Android-Projekt, Entwicklungs-Build und installierbare Test-APK einrichten. Installation, Start, Formulare, Links und Karten auf mindestens einem echten Android-Gerät prüfen.
- [ ] Festlegen, welche App-Dateien für die lokale Nutzung mitgeliefert werden. Externe Karten, Schriftarten und Bilder nicht als automatisch offline verfügbar behandeln.
- [ ] APK-Signierung und Updates dokumentieren. Den Signaturschlüssel sicher aufbewahren und niemals ins Repository oder in die APK legen. Aktualisierungen müssen mit der passenden Signatur installierbar sein.
- [ ] Verteilung und Updates für die private Gruppe klären. APK-Installation und spätere Updates erfolgen ohne Play Store nicht automatisch; eine spätere Store-Veröffentlichung ist nicht beschlossen.

### TODO B: Anmeldung, Reisen und Synchronisierung

- [ ] Firebase-Projekt, Hosting-Region, Kostenmodell und Anmeldeverfahren vor Einrichtung mit dem Produkteigentümer abstimmen. Firebase Authentication und Firestore als erste Option prüfen, nicht als kostenlos oder unbegrenzt voraussetzen.
- [ ] Eindeutige Benutzer- und Reisemitglieds-IDs einführen. Personen dürfen für Berechtigungen und historische Ausgaben nicht nur anhand ihres Anzeigenamens identifiziert werden.
- [ ] Reisen und Mitgliedschaften mit Einladungs- und Entzugsablauf umsetzen. Berechtigungen mit Firestore Security Rules für jede Reise und zugehörige Daten durchsetzen; bloßes Verbergen von Schaltflächen reicht nicht.
- [ ] Stopps, Orte und Ausgaben getrennt und mit stabilen IDs speichern, statt die gesamte Reise bei jeder Änderung als ein einziges Dokument zu überschreiben. Nur freigegebene Mitglieder erhalten Zugriff.
- [ ] Synchronisierungszustände wie „ausstehend“, „synchronisiert“ und „fehlgeschlagen“ anzeigen. Ablehnungen durch Berechtigungsregeln oder Netzwerkfehler dürfen nicht wie erfolgreiche Synchronisierung wirken.
- [ ] Offline-Verhalten auf Android testen: Was kann nach einer ersten erfolgreichen Anmeldung und Synchronisierung ohne Internet gelesen oder geändert werden? Nur bereits lokal vorhandene Daten sind ohne Netz verfügbar. Bei Capacitor unterscheiden sich natives Firestore-SDK und Web-SDK; deren Cache-Verhalten darf nicht gleichgesetzt werden.
- [ ] Gleichzeitige und Offline-Änderungen an demselben Eintrag behandeln. Firestore verwendet standardmäßig „last write wins“ für Änderungen am selben Dokument. Die App muss Konflikte, insbesondere bei Ausgaben und Reihenfolgen, erkennen oder auf andere nachvollziehbare Weise verhindern, dass Änderungen unbemerkt verloren gehen. Transaktionen benötigen je nach Vorgang eine Online-Verbindung.
- [ ] Kosten, Lese- und Schreibzugriffe, Backups, Wiederherstellung und Löschung testen. Sicherheitsregeln sowie Verhalten bei entzogenem Zugriff prüfen. Falls ein Backend mit privilegierten Admin-SDKs arbeitet, muss es Zugriff selbst prüfen, da solche Zugriffe Firestore Security Rules umgehen können.

### TODO C: Vorhandene lokale Daten übernehmen

- [ ] Vor der Migration eine ausdrücklich gestartete Exportmöglichkeit für `michi-trip-v1` im bisherigen Browser-Prototyp vorsehen. Der Browserspeicher und der Speicher der installierten App sind getrennte Umgebungen; ein automatischer Zugriff auf die Browserdaten darf nicht vorausgesetzt werden.
- [ ] Import in der Android-App mit Vorschau und Bestätigung ermöglichen. Reise, Stopps, Orte, Reihenfolge, Personen und Ausgaben einschließlich Zahlenden und Beteiligten prüfen und auf stabile neue IDs abbilden.
- [ ] Mehrdeutige Personennamen oder Konflikte vor dem Import anzeigen und eine Zuordnung ermöglichen. Die ursprünglichen Browserdaten nicht automatisch löschen oder in ein Konto hochladen.
- [ ] Import erneut ausführen und Abbruch beziehungsweise Fehler testen: keine stillen Duplikate, keine verlorenen Ausgaben und ein dokumentierter Rückweg zur gesicherten Ausgangsversion.

### TODO D: Persönlicher KI-Zugang und Recherche

Der geplante Standard ist **ein persönlicher KI-API-Key pro Benutzer**, sofern die Person die optionale KI nutzen möchte. Ein API-Key eines Modellanbieters ist nicht dasselbe wie ein privates GitHub-Copilot-Abo. Ein Chat-Abonnement enthält nicht automatisch API-Guthaben. Anbieter, Modell und Kostenrahmen sind vor der Implementierung noch auszuwählen; zuerst reicht ein unterstützter Anbieter.

- [ ] Eine optionale Einstellung für Anbieter und persönlichen Zugang anbieten. Benutzer können ihren Zugang prüfen, ersetzen und entfernen. Andere Reisemitglieder dürfen den Key weder sehen noch verwenden.
- [ ] Keine Schlüssel im Quellcode, in der APK, in Browser-`localStorage`, im Klartext in Firestore, in Logs oder in Crash-Berichten ablegen. Lokale Android-Zugangsdaten über eine etablierte, plattformgeeignete Lösung mit Android Keystore schützen und nicht in ungeschützte Geräte-Backups aufnehmen. Keine eigene kryptografische Implementierung entwickeln.
- [ ] Klären, ob eine Anfrage direkt vom Gerät oder über ein Backend erfolgt. Falls das Backend einen Key für einen angeforderten Auftrag benötigt, darf es ihn nur nach authentifizierter, autorisierter Anfrage entgegennehmen, nur für die erforderliche Verarbeitung verwenden und nicht protokollieren oder an andere Benutzer weitergeben. Transport und Verarbeitung müssen geschützt sein.
- [ ] Standardmäßig keine dauerhafte serverseitige Schlüsselspeicherung voraussetzen. Später automatisch startende Jobs benötigen jedoch einen zum Startzeitpunkt serverseitig verfügbaren Zugang; das erfordert eine gesonderte Entscheidung, Einwilligung, geeignete Geheimnisverwaltung, Zugriffskontrolle und Löschmöglichkeit. Ein bereits gestarteter Auftrag kann je nach Implementierung auch nach Verbindungsabbruch weiterlaufen.
- [ ] Für ein späteres Copilot-Angebot separat prüfen, ob eine Anmeldung je Benutzer über das offizielle Copilot SDK und GitHub OAuth zu Lizenz, Datenschutz und Betrieb passt. Einen Anbieter-API-Key nicht als Copilot-Zugang ausgeben und das persönliche Copilot-Konto des Produkteigentümers nicht stillschweigend für Freunde verwenden.
- [ ] Ein kleines erstes KI-Szenario festlegen, zum Beispiel eine Recherche zu einem gespeicherten Ort. Nutzungs- und Kostenhinweise, Limits sowie Fehler bei ungültigem Key, fehlendem Guthaben, Zeitüberschreitung und Netzwerkabbruch anzeigen.
- [ ] Für aktuelle Informationen geeignete, zulässige Such- oder Datenanbieter auswählen. Verfügbarkeit von Websuche, Fahrplänen, Öffnungszeiten oder Preisen nicht allein wegen eines KI-Modells annehmen. Quellen und Abrufzeit anzeigen, sofern verfügbar; Unbekanntes als unbekannt kennzeichnen.
- [ ] Vor Übertragung von Reiseinhalten an einen KI- oder Suchanbieter erkennbar machen, welche Daten geteilt werden. Standort und andere persönliche Daten nur soweit erforderlich und nach entsprechender Zustimmung verwenden.
- [ ] KI-Ergebnisse zunächst als Vorschlag anzeigen. Änderungen an gemeinsamen Reisen, Ausgaben oder Orten nur nach ausdrücklicher Bestätigung und regulärer Berechtigungsprüfung speichern. Keine uneingeschränkte Ausführung von Shell-Befehlen, Dateizugriffen oder externen Aktionen durch den Agenten freigeben.

### Abnahme für den Arbeitsauftrag

- [ ] Eine signierte Test-APK lässt sich installieren und mit derselben Signatur aktualisieren. Bestehende Grundfunktionen bleiben benutzbar.
- [ ] Zwei eingeladene Benutzer sehen dieselbe Reise auf zwei Android-Geräten. Eine nicht eingeladene Person erhält auch bei direktem Datenbankzugriff keine Reisedaten.
- [ ] Auf einem zuvor synchronisierten Gerät sind ausgewählte Reisedaten offline verfügbar. Offline-Änderungen zeigen ihren ausstehenden Zustand; nach Wiederverbindung werden Erfolge, Ablehnungen und Konflikte korrekt angezeigt.
- [ ] Ein aus dem bisherigen Browser exportierter Beispieldatensatz lässt sich nach Bestätigung importieren. Personen und Ausgaben bleiben korrekt zugeordnet; der ursprüngliche Datensatz bleibt erhalten.
- [ ] Ein Benutzer ohne KI-Key kann Reisen und Ausgaben nutzen. Mit eigenem gültigem Key kann er ein freigegebenes KI-Szenario ausführen; andere Benutzer können den Key nicht lesen oder damit Anfragen auslösen.
- [ ] Schlüssel tauchen weder in APK, Repository, Firestore-Reisedokumenten noch in Anwendungslogs auf. Ersetzen, Entfernen, ungültiger Key und fehlendes Guthaben sind getestet.
- [ ] Ein KI-Vorschlag verändert keine gemeinsamen Reisedaten ohne Bestätigung. Quellen und Grenzen von Rechercheergebnissen sind sichtbar; Tests verwenden Mocks und lösen keine unbeabsichtigten kostenpflichtigen Anfragen aus.

### Vor Umsetzung entscheiden

- Wer sind die ersten Benutzer und wie melden sie sich an: beispielsweise Google-Konto oder E-Mail? Wie werden Einladungen angenommen?
- Welche Android-Versionen und Geräte müssen unterstützt werden? Wird ausschließlich eine private APK-Verteilung angestrebt?
- Welcher KI-Anbieter und welches Modell sollen zuerst unterstützt werden? Ist der persönliche Anbieter-Key der einzige erste Zugang oder wird später zusätzlich GitHub-Copilot-Anmeldung gewünscht?
- Welche konkrete Recherche soll der erste KI-Auftrag erledigen, und darf sie nur auf Abruf oder später auch zeitgesteuert laufen?
- Welche Firebase- und KI-Kosten sind akzeptabel? Welche Region, Datenschutz- und Löschanforderungen gelten?
- Welche Konfliktregel ist für gleichzeitige Änderungen an Stopps, Reihenfolge und Ausgaben fachlich akzeptabel?

Referenzen: [Capacitor](https://capacitorjs.com/docs), [Firestore: Offline-Daten](https://firebase.google.com/docs/firestore/manage-data/enable-offline), [Firebase Security Rules](https://firebase.google.com/docs/rules), [Copilot SDK: GitHub OAuth](https://docs.github.com/en/copilot/how-tos/copilot-sdk/setup/github-oauth).
