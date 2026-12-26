# Michi

Eine kleine, mobilfreundliche Reiseplanungs-App für gemeinsame Reisen. Der Beispielplan startet in Japan; Städte, Orte, Mitreisende und Ausgaben lassen sich anpassen.

## Starten

`index.html` im Browser öffnen oder das Verzeichnis mit einem beliebigen statischen Webserver bereitstellen, zum Beispiel:

```sh
python3 -m http.server 8000
```

Danach <http://localhost:8000> öffnen. Es sind keine Installation und keine API-Schlüssel nötig.

## Funktionen und Grenzen

- Städte mit optionalen Reisedaten hinzufügen, bearbeiten, sortieren und entfernen; Google Maps für Verbindungen mit öffentlichen Verkehrsmitteln öffnen.
- Orte aus einer kleinen Japan-Auswahl oder eigene Orte speichern und auf OpenStreetMap öffnen. Im Dialog für eigene Orte können vollständige Google-Maps-Links eingefügt werden. Name, Kategorie und gegebenenfalls Koordinaten werden aus enthaltenen Angaben vorgeschlagen; Vorschläge bitte prüfen. Kurze Links wie `maps.app.goo.gl` enthalten diese Angaben nicht und können ohne Server nicht aufgelöst werden: Sie bleiben als Link gespeichert, Name und Kategorie müssen manuell ergänzt werden. Andere Links werden ebenfalls gespeichert, aber nicht ausgelesen.
- Ausgaben in Yen erfassen und gleichmäßig auf die jeweils ausgewählten Personen aufteilen. Rundungsreste werden in der ausgewählten Reihenfolge verteilt.
- Alle Daten liegen ausschließlich im lokalen Browserspeicher. Es gibt keine Synchronisierung, Anmeldung oder gemeinsames Bearbeiten über mehrere Geräte. Browserdaten können gelöscht werden; die App ist kein Backup.
- Routen, Fahrpläne, Restaurantinformationen und Empfehlungen werden nicht live geprüft. Externe Karten und Links benötigen Internet und unterliegen den Bedingungen der jeweiligen Anbieter.

## GitHub Pages

Der Workflow unter `.github/workflows/deploy.yml` veröffentlicht den Stand von `main` über GitHub Pages. In den Repository-Einstellungen unter **Pages → Build and deployment → Source** einmal **GitHub Actions** auswählen.
