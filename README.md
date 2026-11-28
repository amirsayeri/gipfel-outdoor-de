# GIPFEL OUTDOOR — React Frontend (Deutsch / LTR)

Ein vollständig deutschsprachiger, responsiver Outdoor- und Bergsport-Demo-Shop. Entwickelt mit **React**, **Vite** und individuellem **CSS**. Keine Backend-Anbindung.

## Lokal starten

Voraussetzung: **Node.js 18+** und npm.

```bash
npm install
npm run dev
```

Danach `http://localhost:5173` im Browser öffnen.

Produktions-Build:

```bash
npm run build
npm run preview
```

## Seiten und Funktionen

- **Startseite** mit Hero, Produktkategorien, Bestseller-Sektion und Markenstory.
- **Shop** mit Kategorien, Preisfilter in Euro, Sortierung und Suche.
- **Produktdetails** mit Bildergalerie, Größen- und Farbauswahl sowie Mengenauswahl.
- **Merkliste** und **Warenkorb**, gespeichert im lokalen Browser (`localStorage`).
- **Demo-Checkout** ohne echte Zahlung oder Übertragung von Kundendaten.
- **Kollektionen** und **Über uns**.
- Mobiles Menü, Warenkorb-Drawer, Produktsuche und Rückmeldungen.

## Hinweise

Dies ist ausschließlich eine **Frontend-Demo**:

- Keine Datenbank, kein Backend, keine API und kein echter Zahlungsprozess.
- Produktdaten und Lagerzahlen sind Beispiele in `src/data/products.js`.
- Alle Preise sind frei gewählte Demopreise in **EUR**, nicht als Umrechnung der ursprünglichen Toman-Preise zu verstehen.
- Der Gutscheincode `PEAK10` gewährt nur innerhalb dieser Demo 10 % Rabatt.
- Versand wird ab 150 € kostenlos angezeigt; das ist ebenfalls eine Demoregel.
- Produktillustrationen sind als lokale SVG-Dateien unter `public/images` enthalten.
- Deutsche Texte, LTR-Layout und Schriften (Manrope/Inter) sind eingestellt.

## Projektstruktur

```text
gipfel-outdoor-de/
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── data/products.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```


## Fehlerdiagnose (diese Version)

- React Error Boundary: Fehler beim Rendern erscheinen als Text statt nur als leere weiße Seite.
- `localStorage`-Schreibfehler werden abgefangen.
- Falls die Seite weiß bleibt, die Entwicklerkonsole öffnen (F12 → Console) und die erste rote Fehlermeldung prüfen.
- Wenn Vite selbst einen Build-Fehler zeigt, im Terminal `npm run build` ausführen.

## Fix — white screen / destroy is not a function
Fixed `ScrollToTop` effect so it returns `undefined` rather than the return value of `window.scrollTo`.

Replace the older project with this version. Then run:
```bash
npm install
npm run dev
```

This project is a UI-only demo; checkout does not connect to a real payment service.
