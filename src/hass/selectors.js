// Hulpfuncties om de gegevens van Home Assistant om te zetten naar wat het dashboard toont.
import config from "../config.js";
import { instellingen } from "../settings/store.js";

export const SCHAKELBAAR = ["light", "switch", "fan"];

const getal = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const domeinVan = (entityId) => entityId.split(".")[0];
export const naam = (e) => e.attributes.friendly_name || e.entity_id;
export const isAan = (e) => e.state === "on";
export const isOnbereikbaar = (e) => e.state === "unavailable";
export const graden = (e) => (e ? `${getal.format(parseFloat(e.state))}°` : null);
export const procent = (e) => (e ? `${Math.round(parseFloat(e.state))}%` : null);

// Verborgen entiteiten en instel-/diagnose-entiteiten horen niet op het dashboard.
export function zichtbaar(hass, entityId) {
  const reg = hass.entities?.[entityId];
  return !reg || (!reg.hidden && !reg.entity_category);
}

// Ruimte-id van de entiteit zelf, anders van het apparaat waar hij bij hoort.
export function ruimteIdVan(hass, entityId) {
  const reg = hass.entities?.[entityId];
  return reg?.area_id ?? hass.devices?.[reg?.device_id]?.area_id ?? null;
}

// "Woonkamer plafondlamp" in de ruimte Woonkamer wordt "Plafondlamp".
export function korteNaam(entity, ruimteNaam) {
  const n = naam(entity);
  const prefix = ruimteNaam ? `${ruimteNaam} `.toLowerCase() : null;
  if (!prefix || !n.toLowerCase().startsWith(prefix)) return n;
  const rest = n.slice(prefix.length);
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

export function statusTekst(e) {
  if (e.state === "unavailable") return "Niet bereikbaar";
  if (e.state === "unknown") return "Onbekend";
  if (!isAan(e)) return "Uit";
  const b = e.attributes.brightness;
  return b != null ? `${Math.round(b / 2.55)}%` : "Aan";
}

const sensorVan = (lijst, deviceClass) =>
  lijst.find(
    (e) => e.attributes.device_class === deviceClass && !isNaN(parseFloat(e.state))
  );

// Lamp, of een stekker/schakelaar die als lamp getoond moet worden (config: als: "lamp").
export const isLamp = (e) => domeinVan(e.entity_id) === "light" || e.als === "lamp";

// Getal uit een attribuut van de thermostaat als nep-sensor, zodat graden()/procent() ermee werken.
const alsSensor = (waarde) => (waarde == null || isNaN(parseFloat(waarde)) ? undefined : { state: String(waarde) });

// Eén regel uit de lijst apparaten: "light.x" of { entity, naam, als }.
export const opgaveVan = (regel) => (typeof regel === "string" ? { entity: regel } : { ...regel });

// Is er een vaste indeling? Die staat in Home Assistant (gewijzigd via Instellingen) of in config.js.
// Plek van elke kamer in de carrousel (zelfde lijst als op de startpagina), voor de automatische kleur.
export function plekInCarrousel(hass, id) {
  return ruimtes(hass)
    .filter((r) => r.vast || r.apparaten.length || r.klimaat)
    .findIndex((r) => r.id === id);
}

export const heeftVasteIndeling = () => Array.isArray(instellingen().ruimtes) || Boolean(config.ruimtes?.length);

// De vaste indeling zoals opgeslagen (met lijsten apparaten en onderdelen altijd ingevuld).
export const vasteIndeling = () =>
  (instellingen().ruimtes ?? config.ruimtes ?? []).map((r) => ({
    ...r,
    apparaten: (r.apparaten ?? []).map(opgaveVan),
    onderdelen: r.onderdelen ?? [],
  }));

// Entiteit met de naam en weergave uit de indeling (bijv. een stekker die als lamp wordt getoond).
export function metOpgave(hass, opgave) {
  const e = hass.states[opgave.entity];
  if (!e) return null;
  return {
    ...e,
    attributes: opgave.naam ? { ...e.attributes, friendly_name: opgave.naam } : e.attributes,
    als: opgave.als,
  };
}

// Ruimtes volgens de vaste indeling.
function vasteRuimtes(hass) {
  return vasteIndeling().map((r) => {
    const items = r.apparaten.map((o) => metOpgave(hass, o)).filter(Boolean);
    const apparaten = items.filter((e) => SCHAKELBAAR.includes(domeinVan(e.entity_id)));
    const klimaat = r.thermostaat ? hass.states[r.thermostaat] : undefined;
    const sensor = (id) => (id && hass.states[id] && !isNaN(parseFloat(hass.states[id].state)) ? hass.states[id] : undefined);
    return {
      id: r.id,
      naam: r.naam,
      icoon: r.icoon,
      kleur: r.kleur,
      area: hass.areas?.[r.id],
      vast: true,
      apparaten,
      aan: apparaten.filter(isAan).length,
      temperatuur: sensor(r.temperatuur) ?? alsSensor(klimaat?.attributes.current_temperature),
      vochtigheid: sensor(r.vochtigheid) ?? alsSensor(klimaat?.attributes.current_humidity),
      lampen: apparaten.filter(isLamp),
      klimaat,
      gordijnen: items.filter((e) => domeinVan(e.entity_id) === "cover"),
      media: items.find((e) => domeinVan(e.entity_id) === "media_player"),
      onderdelen: r.onderdelen,
    };
  });
}

// Alle ruimtes met hun apparaten en klimaat, in de ingestelde volgorde.
// Entiteiten zonder ruimte komen in "Overig". Verborgen ruimtes alleen met { ookVerborgen: true }.
export function ruimtes(hass, { ookVerborgen = false } = {}) {
  const { ruimteVolgorde, verborgenRuimtes } = instellingen();
  const volgorde = (r) => {
    const i = ruimteVolgorde.indexOf(r.id);
    if (i !== -1) return i;
    return r.id === "overig" ? Infinity : 1e6;
  };

  // Vaste indeling (Instellingen of config.js): zelfde volgorde als daar, tenzij anders gesleept.
  if (heeftVasteIndeling()) {
    const vast = vasteRuimtes(hass);
    return vast
      .filter((r) => ookVerborgen || !verborgenRuimtes.includes(r.id))
      .sort((a, b) => volgorde(a) - volgorde(b) || vast.indexOf(a) - vast.indexOf(b));
  }

  const groepen = new Map();
  for (const e of Object.values(hass.states)) {
    const domein = domeinVan(e.entity_id);
    if (![...SCHAKELBAAR, "sensor", "climate", "cover", "media_player"].includes(domein)) continue;
    if (!zichtbaar(hass, e.entity_id)) continue;
    const id = ruimteIdVan(hass, e.entity_id) ?? "overig";
    if (!groepen.has(id)) groepen.set(id, []);
    groepen.get(id).push(e);
  }

  const lijst = [...groepen.entries()].map(([id, items]) => {
    const area = hass.areas?.[id];
    const naamRuimte = area?.name ?? "Overig";
    const apparaten = items.filter((e) => SCHAKELBAAR.includes(domeinVan(e.entity_id)));
    const sensoren = items.filter((e) => domeinVan(e.entity_id) === "sensor");
    const vanDomein = (d) => items.filter((e) => domeinVan(e.entity_id) === d);
    return {
      id,
      naam: naamRuimte,
      area,
      apparaten,
      aan: apparaten.filter(isAan).length,
      temperatuur: sensorVan(sensoren, "temperature"),
      vochtigheid: sensorVan(sensoren, "humidity"),
      lampen: vanDomein("light"),
      klimaat: vanDomein("climate")[0],
      gordijnen: vanDomein("cover"),
      media: vanDomein("media_player")[0],
    };
  });

  return lijst
    .filter((r) => r.apparaten.length || r.temperatuur || r.vochtigheid || r.klimaat)
    .filter((r) => ookVerborgen || !verborgenRuimtes.includes(r.id))
    .sort((a, b) => volgorde(a) - volgorde(b) || a.naam.localeCompare(b.naam, "nl"));
}

// Bedienen staat in actions.js; hier nog beschikbaar voor bestaande imports.
export { toggle, zetUit } from "./actions.js";

export function initialen(naamGebruiker = "") {
  return naamGebruiker.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

// ---- Extra selectors voor de ontwerpvarianten ----

// Alle zichtbare entiteiten van één domein, bijv. entiteiten(hass, "light").
export function entiteiten(hass, domein) {
  return Object.values(hass.states).filter(
    (e) => domeinVan(e.entity_id) === domein && zichtbaar(hass, e.entity_id)
  );
}

export const getalNL = (n, cijfers = 1) =>
  new Intl.NumberFormat("nl-NL", { minimumFractionDigits: cijfers, maximumFractionDigits: cijfers }).format(n);

export const helderheid = (e) => (isAan(e) ? Math.round((e.attributes.brightness ?? 255) / 2.55) : 0);
const modi = (e) => e.attributes.supported_color_modes ?? [];
export const kanDimmen = (e) => modi(e).some((m) => m !== "onoff");
export const kanKleurtemp = (e) => modi(e).includes("color_temp");
export const kelvinBereik = (e) => [e.attributes.min_color_temp_kelvin ?? 2200, e.attributes.max_color_temp_kelvin ?? 6500];
export const kelvin = (e) => e.attributes.color_temp_kelvin ?? 2700;

// Benadering van de lichtkleur bij een kleurtemperatuur (warm oranje → koel blauwwit).
export function kelvinKleur(k) {
  const warm = [255, 166, 87];
  const koel = [214, 230, 255];
  const f = Math.min(1, Math.max(0, (k - 2200) / (6500 - 2200)));
  const [r, g, b] = warm.map((w, i) => Math.round(w + (koel[i] - w) * f));
  return `rgb(${r}, ${g}, ${b})`;
}

// De thermostaat van de eerste ruimte (in de ingestelde volgorde) die er een heeft.
export function hoofdThermostaat(hass) {
  return ruimtes(hass).find((r) => r.klimaat)?.klimaat ?? entiteiten(hass, "climate")[0];
}
export function weer(hass) {
  return hass.states[instellingen().weer] ?? entiteiten(hass, "weather")[0];
}
export const personen = (hass) => entiteiten(hass, "person");
export const scenes = (hass) => entiteiten(hass, "scene");
// Eerste sensor die vermogen (W) of energie (kWh) meet.
const metKlasse = (hass, klasse) =>
  entiteiten(hass, "sensor").find((e) => e.attributes.device_class === klasse && !isNaN(parseFloat(e.state)));
export const vermogen = (hass) => metKlasse(hass, "power");
export const energie = (hass) => metKlasse(hass, "energy");

export const HVAC_TEKST = {
  heat: "Verwarmen",
  cool: "Koelen",
  heat_cool: "Automatisch",
  auto: "Automatisch",
  dry: "Drogen",
  fan_only: "Ventileren",
  off: "Uit",
};
export const ACTIE_TEKST = { heating: "Verwarmt", cooling: "Koelt", idle: "Op temperatuur", off: "Uit" };

export const WEER_TEKST = {
  "clear-night": "Helder",
  cloudy: "Bewolkt",
  exceptional: "Uitzonderlijk",
  fog: "Mist",
  hail: "Hagel",
  lightning: "Onweer",
  "lightning-rainy": "Onweersbuien",
  partlycloudy: "Half bewolkt",
  pouring: "Stortregen",
  rainy: "Regen",
  snowy: "Sneeuw",
  "snowy-rainy": "Natte sneeuw",
  sunny: "Zonnig",
  windy: "Winderig",
  "windy-variant": "Winderig",
};

export const initialenVan = (e) => initialen(naam(e));

// Scènes die bij een ruimte horen: de ruimte van de scène zelf (in Home Assistant in te stellen),
// of anders de ruimtes van de apparaten die in de scène zitten.
export function scenesVoorRuimte(hass, ruimteId) {
  return scenes(hass).filter((s) => {
    const eigen = ruimteIdVan(hass, s.entity_id);
    if (eigen) return eigen === ruimteId;
    return (s.attributes.entity_id ?? []).some((id) => ruimteIdVan(hass, id) === ruimteId);
  });
}

// Naam in de begroeting: uit config.js (als ingevuld), anders de voornaam van je Home Assistant-gebruiker.
export const voornaam = (hass) => config.voornaam || hass.user?.name?.split(" ")[0] || "";

// De ingestelde buitentemperatuursensor (of undefined).
export const buitenSensor = (hass) => hass.states[instellingen().buitenTemperatuur ?? ""];
