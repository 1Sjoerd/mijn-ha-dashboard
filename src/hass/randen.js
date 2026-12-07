// Achtergrondkleur van Home Assistant zelf, zolang dit dashboard open is.
//
// Het dashboard loopt door tot in de randen van het scherm (onder de klok en de thuisbalk). Dat vraagt
// `handle_safe_area: true` bij panel_custom in configuration.yaml; anders houdt Home Assistant die
// zones vrij en vult ze met zijn eigen (bijna zwarte) achtergrond.
// Wat er dan nog van Home Assistant zelf te zien kan zijn (bijv. als je op een iPhone voorbij de rand
// van de pagina trekt), krijgt hier dezelfde kleur als het dashboard: de kleur van de gekozen kamer op
// de startpagina, anders de basiskleur van de achtergrond. Bij het verlaten zetten we alles terug.

const DONKER = "(prefers-color-scheme: dark)";
const BASIS = { donker: [5, 5, 7], licht: [242, 242, 247] }; // zelfde als .home-sfeer en tokens.css
const WALLPAPER = { donker: [5, 5, 7], licht: [238, 240, 246] };
const MENG = { donker: 0.12, licht: 0.16 };

let homeKleur = null; // [r, g, b] van de gekozen kamer
let opHome = true;
let actief = false;
let oud = null; // oorspronkelijke waarden om terug te zetten

const hexNaarRgb = (hex) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const meng = (a, b, t) => a.map((v, i) => Math.round(v * t + b[i] * (1 - t)));
const css = ([r, g, b]) => `rgb(${r}, ${g}, ${b})`;

function pasToe() {
  if (!actief) return;
  const stand = matchMedia(DONKER).matches ? "donker" : "licht";
  const kleur =
    opHome && homeKleur ? meng(homeKleur, BASIS[stand], MENG[stand]) : WALLPAPER[stand];
  const html = document.documentElement;
  html.style.transition = "background-color 0.7s ease";
  html.style.backgroundColor = css(kleur);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", css(kleur));
}

export function startRanden() {
  if (actief) return;
  const html = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  oud = {
    achtergrond: html.style.backgroundColor,
    overgang: html.style.transition,
    thema: meta?.getAttribute("content"),
  };
  actief = true;
  matchMedia(DONKER).addEventListener?.("change", pasToe);
  pasToe();
}

export function stopRanden() {
  if (!actief) return;
  actief = false;
  matchMedia(DONKER).removeEventListener?.("change", pasToe);
  const html = document.documentElement;
  html.style.backgroundColor = oud.achtergrond;
  html.style.transition = oud.overgang;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && oud.thema != null) meta.setAttribute("content", oud.thema);
}

// Kleur van de gekozen kamer (een #hex-kleur), door de startpagina doorgegeven.
export function zetHomeKleur(hex) {
  homeKleur = hex ? hexNaarRgb(hex) : null;
  pasToe();
}

// Staat de startpagina bovenaan (of een andere pagina, zoals Instellingen)?
export function zetOpHome(ja) {
  opHome = ja;
  pasToe();
}
