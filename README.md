# PDF-Zugfertig – Website

Statische Marketing-Website für den Service „PDF-Zugfertig" von Christian Stallwanger:
PDF-Rechnungen werden als ZUGFeRD-Hybrid-E-Rechnungen (PDF/A-3 + eingebettetes EN-16931-XML)
zugestellt. Reines HTML/CSS/JS, kein Build-Schritt, bereit für GitHub Pages.

**🌐 Live-Seite:** <https://luger1967.github.io/pdf-zugfertig/>

## Inhalt

| Datei              | Zweck                                        |
|--------------------|-----------------------------------------------|
| `index.html`       | Landingpage (Hero, ZUGFeRD, Leistungen, FAQ, Kontaktformular) |
| `danke.html`       | Dankeseite nach erfolgreichem Formularversand  |
| `impressum.html`   | Impressum (§ 5 TMG / § 5 DDG)                 |
| `datenschutz.html` | Datenschutzerklärung (DSGVO)                  |
| `styles.css`       | gesamtes Styling                               |
| `script.js`        | Mobile-Navigation, FAQ-Akkordeon, AJAX-Kontaktformular |
| `assets/favicon.svg` | Favicon / Marke                             |

## Kontaktformular

Das Formular sendet per Formspree (Endpunkt `https://formspree.io/f/mpprnpka`).
Der Versand läuft per AJAX; nach Erfolg wird auf `danke.html` geleitet.
Eingehende Nachrichten landen im Formspree-Dashboard des Absenders bzw. per
E-Mail bei Christian Stallwanger.

## Live-Deployment (GitHub Pages)

1. GitHub-Account erstellen auf <https://github.com/signup>
2. Neues **öffentliches** Repository anlegen (z. B. `pdf-zugfertig`),
   **keine** README/Lizenz/.gitignore vorab anlegen (leeres Repo).
3. Lokales Repo mit GitHub verbinden und hochladen:

   ```powershell
   git remote add origin https://github.com/<DEIN-USERNAME>/pdf-zugfertig.git
   git push -u origin main
   ```

   Beim ersten Push meldet sich Git for Windows im Browser zur Anmeldung an.
4. Auf GitHub: **Settings → Pages → Source: „Deploy from a branch"**,
   Branch `main`, Ordner `/ (root)` → **Save**.
5. Nach 1–2 Minuten ist die Seite live unter
   `https://<DEIN-USERNAME>.github.io/pdf-zugfertig/`

## Änderungen veröffentlichen

```powershell
git add -A
git commit -m "Beschreibung der Änderung"
git push
```

GitHub Pages aktualisiert die Live-Seite automatisch nach jedem Push.