# TEST_APP

## Regels voor Claude

- Werk dit bestand (`CLAUDE.md`) altijd bij wanneer er bestanden worden toegevoegd, verwijderd of van rol veranderen.
- Reageer in het Nederlands.

Leerproject: simpele teller-app om te begrijpen hoe HTML, CSS en JS samenwerken.

## Structuur

- `index.html` — De hoofdpagina. Laadt de CSS en JS bestanden in.
- `style.css` — Alle visuele opmaak, gescheiden van de HTML.
- `app.js` — De logica (klikken op de knop hoogt het getal op).
- `server.js` — Lokale webserver (Node.js) om de app via http te serveren.

## Hoe het samenwerkt

1. De browser opent `index.html`.
2. De `<link>` tag laadt `style.css` — dit bepaalt hoe alles eruitziet.
3. De `<script>` tag onderaan laadt `app.js` — dit voegt interactiviteit toe.
4. In `app.js` wordt de knop opgezocht via zijn `id` en krijgt een click-event.
