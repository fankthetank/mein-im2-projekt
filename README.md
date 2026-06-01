# CookMood

CookMood ist eine Rezept-Webapp, mit der man nach Gerichten suchen, zufällige Rezepte entdecken und Favoriten speichern kann. Die App nutzt die öffentliche API von **TheMealDB**, um Rezeptdaten wie Bilder, Kategorien, Herkunft und Zutaten anzuzeigen.

## Funktionen

- Rezepte über ein Suchfeld suchen
- Nach Kategorien oder Hauptzutaten filtern
- Zufälliges Gericht anzeigen
- Detailansicht mit Zutaten öffnen
- Favoriten im Browser speichern
- Favoriten-Ansicht anzeigen
- Zurück zur Startseite über Klick auf das Logo
- Responsives Design für Desktop und Mobile

## Technologien

- HTML
- CSS
- JavaScript
- TheMealDB API
- LocalStorage

## Projektaufbau

Das Projekt besteht aus drei Hauptdateien:

```text
index.html
style.css
script.js
```

In der `index.html` habe ich die Grundstruktur der Website aufgebaut. Dazu gehören Header, Suchfeld, Kategorie-Buttons, Ergebnisbereich, Favoriten-Ansicht und das Modal für die Detailansicht.

Beim `script.js` habe ich versucht, möglichst viel selbst umzusetzen. Bei einigen Funktionen wie dem Erstellen der Cards, der Detailansicht, der Favoriten-Logik und dem Zurücksetzen auf die Startseite habe ich Claude als Unterstützung genutzt.

Das `style.css` wurde grösstenteils mit Claude erstellt. Ich habe Claude mein UX-Design und meine Vorstellungen aus dem Unterricht gegeben und war erstaunt, wie gut das Ergebnis funktioniert hat. Danach habe ich nur noch kleinere Anpassungen vorgenommen, zum Beispiel bei Emojis, Abständen und einzelnen Design-Details.

## Was ich gelernt habe

Durch das Projekt habe ich besser verstanden, wie HTML, CSS und JavaScript zusammenarbeiten. Besonders hilfreich war die Arbeit mit einer echten API und das dynamische Erstellen von Inhalten mit JavaScript.

Ich habe unter anderem gelernt:

- wie man Daten mit `fetch()` lädt
- wie `async` und `await` funktionieren
- wie man Elemente mit JavaScript erstellt und verändert
- wie man EventListener einsetzt
- wie man Daten im `localStorage` speichert
- wie man eine Startseite per Klick zurücksetzt

## Einsatz von KI

Claude wurde als Hilfsmittel verwendet, vor allem bei komplexeren JavaScript-Funktionen und beim CSS. Ich habe den Code anschliessend angepasst und versucht, die einzelnen Teile zu verstehen.

## Fazit

CookMood war ein spannendes Projekt, bei dem ich viele Grundlagen aus HTML, CSS und JavaScript praktisch anwenden konnte. Besonders interessant war für mich die Verbindung von Design, API-Daten und interaktiven Funktionen.
