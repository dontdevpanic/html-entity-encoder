# HTML Entity Encoder & Decoder

> 🇬🇧 [English Version / Englische Version](README.md)

Ein einfaches, elegantes Web-Tool zum Umwandeln von Text in HTML-Entities und zurück. Perfekt für E-Mail-Verschleierung, Datenschutz und sichere Darstellung von Sonderzeichen.

**[Live Demo](https://dontdevpanic.github.io/html-entity-encoder/)**

![HTML Entity Encoder](html-entity-encoder.jpg)

## Features

- **Text in Entities umwandeln**: Jeden Text in numerische HTML-Entities konvertieren (z.B. `A` → `&#65;`)
- **Entities in Text zurückwandeln**: Entity-Codes wieder in lesbaren Text umwandeln
- **Paste-Buttons**: Schnelles Einfügen aus der Zwischenablage für einen nahtlosen Workflow
- **One-Click Copy**: Einfache Zwischenablage-Funktion für die Ausgabe
- **Zweisprachige Oberfläche**: Verfügbar auf Deutsch und Englisch
- **Dark/Light Mode**: Umschalten zwischen Themes mit persistenter Einstellung
- **Cleanes Interface**: Minimales, ablenkungsfreies Design
- **Mobile Responsive**: Funktioniert nahtlos auf allen Geräten
- **Barrierefreiheit**: WCAG AA konforme Kontrastverhältnisse
- **Keine Dependencies**: Pure Vanilla JavaScript

## Einsatzbereiche

### 1. E-Mail-Adressen vor Spam-Bots schützen
Schütze E-Mail-Adressen vor Spam-Bots, indem du sie in Entities umwandelst:
```html
<!-- Anstatt -->
<a href="mailto:info@example.com">info@example.com</a>

<!-- Verwende -->
<a href="mailto:&#105;&#110;&#102;&#111;&#64;&#101;&#120;&#97;&#109;&#112;&#108;&#101;&#46;&#99;&#111;&#109;">
    &#105;&#110;&#102;&#111;&#64;&#101;&#120;&#97;&#109;&#112;&#108;&#101;&#46;&#99;&#111;&#109;
</a>
```

### 2. Telefonnummern verschleiern
Verstecke Telefonnummern vor Crawlern, während sie für User sichtbar bleiben.

### 3. Datenschutzerklärungen & Impressum
Verschleiere Pflichtangaben in Datenschutzerklärungen und rechtlichen Hinweisen.

### 4. Sonderzeichen
Bette Unicode und Sonderzeichen sicher ein, unabhängig von der Datei-Kodierung.

## Los geht's

### Option 1: Online nutzen
Besuche einfach die [Live Demo](https://dontdevpanic.github.io/html-entity-encoder/)

**Keine Installation. Keine Cookies. Kein Tracking.** Alles läuft lokal in deinem Browser.

### Option 2: Lokal ausführen

1. Repository klonen:
```bash
git clone https://github.com/dontdevpanic/html-entity-encoder.git
cd html-entity-encoder
```

2. `index.html` im Browser öffnen - fertig!

Kein Build-Prozess, keine Dependencies, keine Komplikationen.

## Projektstruktur

```
html-entity-encoder/
├── index.html          # Haupt-HTML-Struktur (Deutsch)
├── index-en.html       # Englische Version
├── style.css           # Styles mit Dark/Light Mode
├── script.js           # Encode/Decode-Funktionalität
├── favicon.svg         # Site Favicon
├── info.svg            # Info-Icon
├── LICENSE             # MIT-Lizenz
└── README.md           # Englische README
└── README-de.md        # Diese Datei!
```

## Wie es funktioniert

### Encoding
Der Encoder verwendet JavaScripts `charCodeAt()` Methode, um jedes Zeichen in seinen Unicode-Code-Point zu konvertieren:

```javascript
function encodeText(str) {
    let encoded = '';
    for (let i = 0; i < str.length; i++) {
        encoded += '&#' + str.charCodeAt(i) + ';';
    }
    return encoded;
}
```

### Decoding
Der Decoder verwendet einen regulären Ausdruck und `String.fromCharCode()`, um Entities zurück zu konvertieren:

```javascript
function decodeEntities(str) {
    return str.replace(/&#(\d+);/g, (match, dec) => {
        return String.fromCharCode(dec);
    });
}
```

## ⚠️ Wichtige Hinweise

- **Das ist Obfuskation, keine Verschlüsselung!** Der Text ist nicht "geheim" - Browser wandeln die Entities automatisch zurück in lesbaren Text.
- **Eingeschränkter Schutz**: Funktioniert nur gegen einfache Bots, die nach bestimmten Mustern scannen.
- **Nicht für echte Sicherheit**: Verlasse dich nicht darauf für den Schutz wirklich sensibler Daten. Nutze dafür richtige Sicherheitsmaßnahmen.

## Anpassung

### Theme-Farben
Ändere CSS-Variablen in `style.css`:

```css
:root {
    --accent-primary: #0056b3;  /* Primäre Akzentfarbe */
    --bg-primary: #ffffff;      /* Light Mode Hintergrund */
}

[data-theme="dark"] {
    --bg-primary: #1a1a1a;      /* Dark Mode Hintergrund */
    --accent-button: #2b7de9;   /* Dark Mode Button-Farbe */
}
```

### Schriftarten
Ändere den Font-Stack in `style.css`:

```css
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', ...;
}
```

## Mitwirken

Beiträge sind willkommen! Fühle dich frei:

- Bugs zu melden
- Neue Features vorzuschlagen
- Pull Requests einzureichen
- Dokumentation zu verbessern

## Lizenz

Dieses Projekt ist Open Source und unter der [MIT-Lizenz](LICENSE) verfügbar.

## Entwicklung

- Erstellt mit ❤️ von [Bianca | DevPanicZone](https://github.com/dontdevpanic)
- Teil des [DevPanicZone](https://devpaniczone.de/) Lernprojekts
- Dieses Tool wurde mit KI-Unterstützung entwickelt

## Verwandte Projekte

Schau dir andere Tools von DevPanicZone an:
- [HTML Code Escaper](https://github.com/dontdevpanic/html-code-escaper) - HTML-Code auf Websites anzeigen

## Feedback

Hast du Fragen oder Vorschläge? Gerne ein [Issue eröffnen](https://github.com/dontdevpanic/html-entity-encoder/issues) auf GitHub!

---

**Gib diesem Repo einen Stern, wenn du es nützlich findest!**