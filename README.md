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
- **Produktdetails** mit echtem Produktfoto, verlinkter Modell- und Bildquelle, Größen- und Farbauswahl sowie Mengenauswahl.
- **Merkliste** und **Warenkorb**, gespeichert im lokalen Browser (`localStorage`).
- **Demo-Checkout** ohne echte Zahlung oder Übertragung von Kundendaten.
- **Kollektionen** und **Über uns**.
- Mobiles Menü, Warenkorb-Drawer, Produktsuche und Rückmeldungen.

## Hinweise

Dies ist ausschließlich eine **Frontend-Demo**:

- Keine Datenbank, kein Backend, keine API und kein echter Zahlungsprozess.
- 50 Produkte in 5 Kategorien: 8 Rucksäcke, 12 Schuhe und Bekleidungsartikel, 12 Campingartikel, 8 Ausrüstungsartikel und 10 Accessoires.
- Der Katalog enthält 50 reale, unterschiedliche Markenmodelle, unter anderem von Osprey, deuter, Salomon, Patagonia, MSR, Petzl und Nalgene. `brand`, `model`, `productSource` und `sourceCheckedAt` dokumentieren die Modelle und ihre Quellen. Die zwölf ursprünglichen Produkt-IDs bleiben für bestehende Links erhalten.
- Preise, Bewertungen, angebotene Größen und Lagerzahlen sind weiterhin Daten des Demo-Shops; sie sind keine Live-Angebote oder Bestandsauskünfte der Hersteller.
- Alle Preise sind frei gewählte Demopreise in **EUR**, nicht als Umrechnung der ursprünglichen Toman-Preise zu verstehen.
- Der Gutscheincode `PEAK10` gewährt nur innerhalb dieser Demo 10 % Rabatt.
- Versand wird ab 150 € kostenlos angezeigt; das ist ebenfalls eine Demoregel.
- Alle 50 Produkte verwenden Fotos der jeweiligen realen Modelle statt allgemeiner Stockfotos oder SVG-Illustrationen. Auch Kategorien und Kollektionen verwenden diese Produktfotos.
- Optimierte JPEG-Dateien liegen lokal unter `public/images/products/`; zur Anzeige ist keine Verbindung zu einer externen Bildplattform nötig.
- `remoteImage` und `productSource` enthalten die Herkunft der jeweiligen Aufnahme. Die Detailseite verlinkt auf die Produkt- und Bildquelle. Die abgebildete Modellfarbe wird als einzelne Farboption geführt; Größen sind Demo-Auswahlwerte.
- Die Bilddateien lassen sich unter Windows mit `./scripts/cache-product-images.ps1` erneut laden. Vorhandene gültige Dateien werden wiederverwendet; `-Refresh` lädt sie neu. Dafür werden Node.js, PowerShell und curl benötigt.
- Der maximale Preisfilter wird aus dem Katalog berechnet, damit auch teurere Zelte und Trekkingrucksäcke standardmäßig sichtbar sind.
- Die bisherigen lokalen SVG-Dateien bleiben als ungenutzte Altbestände erhalten; die Landschaftsillustrationen werden weiterhin für die Markenbereiche verwendet.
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
