# ihrePutzfrau.ch – Website (Astro)

Statischer Nachbau der bisherigen WordPress/Elementor-Seite mit [Astro](https://astro.build) –
ohne WordPress, ohne Plugins, einzige Abhängigkeit ist `astro`.

## Seiten

| Pfad | Inhalt |
|---|---|
| `/` | Startseite (Putzfrau Zürich) |
| `/bewerber/` | Karriereseite |
| `/kontakt/` | Anfrage „Kostenlose Vorort-Besichtigung“ (mehrstufiges Formular) |
| `/kontakt-bewerber/` | Bewerbungsformular |
| `/impressum/`, `/datenschutz/` | Rechtliches |

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Ausgabe in dist/
```

Node.js ≥ 22.23 wird benötigt (getestet mit Node 26 LTS).

## Aufbau

- `src/pages/` – eine Astro-Datei pro Seite
- `src/layouts/Base.astro` – HTML-Gerüst, Meta-Tags, Styles, Script
- `src/fragments/` – Seiteninhalte als statisches HTML (aus der alten Seite übernommen)
- `src/components/StepForm.astro` – eigenes mehrstufiges Formular (ersetzt Gravity Forms)
- `src/data/forms.ts` – Felder der beiden Formulare
- `public/css/` – Design (Seiten-Styles + `components.css` für Menü, Flip-Box, FAQ, Formular)
- `public/js/site.js` – eigenes Script: Animationen, Burger-Menü, FAQ, Zähler, Videos, Lottie
- `public/media/` – Bilder, Videos, Lottie-Animationen, Schriften (alles lokal, keine Google-Fonts)

Ersetzt wurden alle kostenpflichtigen/fremden Bausteine: Elementor Pro (Menü, Header/Footer,
Flip-Box, Lottie), Gravity Forms, Borlabs Cookie, jQuery sowie BugHerd. Für die Lottie-Animationen
liegt der Open-Source-Player `lottie-web` (MIT) als statische Datei in `public/js/vendor/`.

## Formulare

Die Formulare senden per `fetch` an die Adresse in der Umgebungsvariable `PUBLIC_FORM_ENDPOINT`
(z. B. Formspree, Basin oder ein eigener Endpunkt). Ist sie nicht gesetzt, laufen die Formulare
im Testmodus: Sie zeigen die Bestätigung, verschicken aber nichts.
Auf GitHub: *Settings → Secrets and variables → Actions → Variables → `PUBLIC_FORM_ENDPOINT`*.

## Deployment

Jeder Push auf `main` baut die Seite und veröffentlicht sie über GitHub Pages
(`.github/workflows/deploy.yml`). Die Seite ist per `noindex` von Suchmaschinen ausgeschlossen,
solange sie eine Testversion ist (siehe `src/layouts/Base.astro`).
