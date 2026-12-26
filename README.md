# Hashi Dash

Ein schnelles Jump-and-Run über die Dächer eines Nachtmarkts, direkt im Browser.

**Spielen:** https://hashi-dash.web.app/

## Aufbau
- `docs/` ist die fertige Webseite. Sie wird gebaut, nicht von Hand geändert, und bei jedem Push auf `main` automatisch zu Firebase Hosting hochgeladen.
- `spiel/index.html` ist das Spiel, `spiel/web/` die Anmeldung und der Online-Teil.
- `spiel/firebase-regeln.json` sind die Zugriffsregeln für die Firebase Realtime Database.

## Neu bauen
    cd spiel && npm install && cd ..
    python3 spiel/web/build.py docs
