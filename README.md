# Mijn HA-dashboard

Een eigen dashboard voor Home Assistant, gebouwd in React, in de stijl van iOS (glas, grote kaarten,
vegen tussen kamers). Het draait als gewone pagina in Home Assistant, dus het werkt in de browser én
in de Home Assistant-app, ook buitenshuis, met dezelfde login en meldingen.

<p>
  <img src="docs/startpagina.jpg" width="280" alt="Startpagina met de kamers in een carrousel">
  &nbsp;
  <img src="docs/instellingen-ruimte.jpg" width="280" alt="Instellingen van een kamer: naam, icoon en kleur">
</p>

**Wat het doet**

- Per kamer een kaart met lampen, temperatuur en luchtvochtigheid; vegen om van kamer te wisselen.
  Daaronder de thermostaat, scènes, lampen, gordijnen en extra onderdelen van die kamer.
- Alles instellen op je telefoon, onder het tandwiel: kamers, welke apparaten erbij horen, namen,
  iconen, kleuren, extra onderdelen (weer, stroomverbruik, mediaspeler…) en de startpagina.
  Geen YAML, niet opnieuw bouwen.
- Bediening die meteen reageert en niet verspringt, ook bij trage lampen, thermostaten en rolluiken.
- Licht en donker, Nederlandstalig, iconen van [Phosphor](https://phosphoricons.com).

## Hoe het in elkaar zit

Home Assistant kan een eigen pagina in de zijbalk tonen met
[`panel_custom`](https://www.home-assistant.io/integrations/panel_custom/). Je wijst een JavaScript-bestand
aan; Home Assistant laadt dat en zet er een HTML-element van op de pagina. Meer is het niet.

```
Home Assistant (zijbalk › Thuis)
  └─ laadt /local/mijn-dashboard.js           ← lader, staat in /config/www/
       ├─ leest mijn-dashboard-versie.txt      ← welke versie is de nieuwste?
       └─ laadt mijn-dashboard-app.js?v=…      ← het dashboard: React, CSS en iconen in één bestand
            └─ <mijn-dashboard>                 ← krijgt van Home Assistant steeds een nieuwe `hass`
```

- **`hass`** is het object dat Home Assistant aan het element geeft: alle apparaten met hun status
  (`hass.states`), de kamers, de ingelogde gebruiker, en functies om iets te bedienen
  (`hass.callService`). Verandert er iets in huis, dan krijgt het element een nieuwe `hass` en tekent
  React opnieuw. Er is geen server of token nodig: het dashboard gebruikt de verbinding van Home Assistant zelf.
- **De lader** bestaat omdat Home Assistant bestanden uit `/local` een maand in de cache laat staan.
  De lader vraagt elke keer het versienummer op en laadt dan precies die versie. Bijwerken is dus:
  bestanden vervangen, zonder herstart.
- **Instellingen** (kamers, kleuren enzovoort) staan in Home Assistant zelf, via de opslag die de
  frontend daarvoor heeft (`frontend/set_system_data`). Ze gelden dus voor iedereen in huis, op elk
  toestel, en overleven een update van het dashboard.
- Het dashboard draait in een **shadow DOM**: de opmaak van Home Assistant en die van het dashboard
  zitten elkaar niet in de weg.

## Wat je nodig hebt

- **Home Assistant 2025.12 of nieuwer.** Ouder werkt ook, maar dan kun je niets instellen onder het
  tandwiel (het dashboard deelt dan alles zelf in, zie verderop).
- Een manier om bestanden in `/config/www/` te zetten, bijvoorbeeld de app **File editor**,
  **Studio Code Server** of **Samba share** uit de add-on-winkel.
- Alleen als je zelf iets wilt aanpassen: [Node.js](https://nodejs.org) 20 of nieuwer.

## Installeren

1. **Bestanden neerzetten.** Kopieer de drie bestanden uit de map [`dist/`](dist) naar `/config/www/`
   in Home Assistant (maak de map `www` aan als hij er nog niet is):
   - `mijn-dashboard.js` – de lader
   - `mijn-dashboard-app.js` – het dashboard
   - `mijn-dashboard-versie.txt` – het versienummer

2. **Pagina toevoegen.** Zet dit in `configuration.yaml`:

   ```yaml
   panel_custom:
     - name: mijn-dashboard
       sidebar_title: Thuis
       sidebar_icon: mdi:home
       url_path: thuis
       module_url: /local/mijn-dashboard.js
       handle_safe_area: true # alleen HA 2026.9+: dashboard loopt door tot in de schermranden
   ```

   Heb je een oudere Home Assistant dan 2026.9, laat dan de regel `handle_safe_area` weg.

3. **Herstart Home Assistant** (Instellingen › Systeem › opnieuw opstarten). Bestond de map `www` nog
   niet, dan is die herstart sowieso nodig. Daarna staat **Thuis** in de zijbalk.

4. **Inrichten** op je telefoon of computer, onder het **tandwiel rechtsboven** (alleen beheerders zien dat):
   - **Ruimtes**: tik op een kamer om naam, icoon, kleur, apparaten en extra onderdelen te kiezen.
     Sleep om de volgorde te wijzigen, of voeg een kamer toe.
   - **Startpagina**: zet **Voor iedereen** aan als Home Assistant met dit dashboard moet openen in
     plaats van Home. Sluit daarna de app helemaal af en open hem opnieuw.

### Hoe de kamers gevuld worden

Zolang je niets hebt ingesteld, deelt het dashboard alles zelf in op basis van de **ruimtes in Home
Assistant** (Instellingen › Gebieden): een lamp hoort bij de ruimte van de entiteit, anders bij die van
het apparaat. De temperatuur en luchtvochtigheid komen van de eerste sensor in die ruimte. Heb je je
apparaten daar al netjes ingedeeld, dan staat alles meteen goed.

Wijzig je iets onder het tandwiel, dan wordt vanaf dat moment de hele indeling in Home Assistant bewaard
en gaat die voor. **Startwaarden herstellen** (onderaan de instellingen) zet alles terug.

## Bijwerken

Vervang de drie bestanden in `/config/www/` door de nieuwe uit `dist/`. Herstarten hoeft niet: bij het
volgende openen laadt de lader de nieuwe versie. Je instellingen blijven bewaard.

## Zelf aanpassen

```bash
npm install
npm run dev     # testversie met een nep-huis in je browser, zonder Home Assistant
npm run build   # maakt de drie bestanden in dist/
```

Na `npm run build` kopieer je `dist/` weer naar `/config/www/` (zie Bijwerken).

In de testversie (`npm run dev`) staat bovenin een knop **Componenten** met alle bouwstenen op een rij.
Het nep-huis reageert met opzet traag, zoals een echt huis. Achter het adres kun je zetten:
`?snel` (alles reageert direct), `?gast` (bekijk het als iemand die geen beheerder is) en
`?oud` (doe alsof Home Assistant ouder is dan 2025.12).

### Waar wat staat

| Map / bestand | Wat |
|---|---|
| `src/panel.jsx` | Het element `<mijn-dashboard>` dat Home Assistant aanmaakt; start React |
| `src/App.jsx` | Welke pagina bij welk adres hoort (`/thuis`, `/thuis/instellingen`, …) |
| `src/pages/` | De schermen: de startpagina met de carrousel en de instellingen |
| `src/components/` | Bouwstenen, elk in een eigen map met `.jsx` en `.css` |
| `src/components/controls/` | Bediening: schuifregelaars, schakelaar, −/+, thermostaatknop |
| `src/hass/` | Alles rond Home Assistant: gegevens uitlezen (`selectors.js`), bedienen (`actions.js`) |
| `src/settings/` | De instellingen onder het tandwiel: startwaarden, opslag in Home Assistant, kamerindeling |
| `src/onderdelen/catalogus.jsx` | De extra onderdelen die je per kamer kunt toevoegen |
| `src/config.js` | Vaste keuzes in de code: naam in de begroeting, eigen iconen, een vaste beginindeling |
| `src/styles/tokens.css` | Kleuren, glas-effect, licht en donker |
| `src/dev/` | Alleen voor `npm run dev`: het nep-huis en de pagina Componenten |
| `vite.config.js` | Bouwt `dist/` en maakt de lader en het versienummer |

### Iets bedienen vanuit je eigen code

Gebruik de functies uit `src/hass/actions.js`, bijvoorbeeld `zetHelderheid(hass, lamp, 50)` of
`toggle(hass, apparaat)`. Die tonen de nieuwe stand meteen en houden hem vast tot het apparaat er echt is
(zie `src/hass/gewenst.js`). Roep je zelf `hass.callService(...)` aan, dan werkt het ook, maar zie je
de stand pas veranderen als het apparaat hem meldt.

### Een nieuw soort onderdeel toevoegen

Wat je per kamer onder **Onderdeel toevoegen** kunt kiezen, staat in `src/onderdelen/catalogus.jsx`.
Een nieuw soort is één blok daar: naam, icoon, welke entiteiten passen, en welk component het toont.
Bovenin dat bestand staat precies hoe. Daarna bouwen en kopiëren; het nieuwe soort staat dan meteen
in de lijst.

## Problemen

- **Thuis staat niet in de zijbalk.** Kijk onder Instellingen › Systeem › Logboeken naar fouten over
  `panel_custom`, en controleer of je Home Assistant hebt herstart.
- **Lege pagina.** Bestaat `/config/www/mijn-dashboard.js`? Open `http://<jouw-ha>:8123/local/mijn-dashboard-versie.txt`:
  zie je een code, dan staan de bestanden goed.
- **De app toont een oude versie.** Sluit de app helemaal af en open hem opnieuw. Helpt dat niet: in de
  app onder Instellingen › Companion-app › Foutopsporing de frontend-cache wissen.
- **Geen tandwiel.** Dat zien alleen beheerders van Home Assistant.
- **"Je Home Assistant is ouder dan 2025.12"** onder het tandwiel: werk Home Assistant bij om instellingen
  te kunnen bewaren.
- **Knoppen reageren niet op tikken.** Zet `embed_iframe: true` onder `module_url` in `configuration.yaml`
  en herstart (het menuknopje linksboven werkt dan mogelijk niet meer).

## Licentie

Iconen: [Phosphor Icons](https://phosphoricons.com) (MIT).
