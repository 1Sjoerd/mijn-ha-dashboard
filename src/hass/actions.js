// Alles wat iets bedient in huis. Elke functie roept een dienst van Home Assistant aan.
//
// Elke functie zet eerst de gewenste stand klaar (gewenst.js), zodat het scherm meteen de nieuwe stand
// toont en niet verspringt terwijl het apparaat er nog naartoe gaat. Geeft Home Assistant een fout,
// dan verschijnt meteen weer de echte stand.
// Dit bestand gebruikt bewust niets uit selectors.js (dat haalt toggle en zetUit hier vandaan).
import { verwacht, vergeet } from "./gewenst.js";

const domeinVan = (id) => id.split(".")[0];
const isAan = (e) => e.state === "on";

// Bij aan/uit weten we precies wat de nieuwe stand wordt; daar sturen we dan ook turn_on/turn_off
// in plaats van toggle. Twee keer snel tikken eindigt zo altijd in de stand die je ziet.
const AAN_UIT = ["light", "switch", "fan", "input_boolean"];

function call(hass, domein, dienst, data, bijFout) {
  return Promise.resolve()
    .then(() => hass.callService(domein, dienst, data))
    .catch((err) => {
      console.error(`${domein}.${dienst} mislukt`, data, err);
      bijFout?.();
    });
}

// Snel achter elkaar tikken (− en +) wordt één opdracht, als je even stopt.
const wachtrij = new Map();
function straks(sleutel, ms, fn) {
  clearTimeout(wachtrij.get(sleutel));
  wachtrij.set(sleutel, setTimeout(() => (wachtrij.delete(sleutel), fn()), ms));
}

export function toggle(hass, e) {
  const id = e.entity_id;
  const domein = domeinVan(id);
  if (!AAN_UIT.includes(domein)) return call(hass, domein, "toggle", { entity_id: id });
  const aan = !isAan(e);
  verwacht(id, "aan", aan);
  return call(hass, domein, aan ? "turn_on" : "turn_off", { entity_id: id }, () => vergeet(id, "aan"));
}

// Zet een lijst entiteiten uit (per domein één aanroep naar Home Assistant).
export function zetUit(hass, entiteiten) {
  const perDomein = {};
  for (const e of entiteiten.filter(isAan)) {
    (perDomein[domeinVan(e.entity_id)] ??= []).push(e.entity_id);
  }
  return Promise.all(
    Object.entries(perDomein).map(([domein, ids]) => {
      if (AAN_UIT.includes(domein)) ids.forEach((id) => verwacht(id, "aan", false));
      return call(hass, domein, "turn_off", { entity_id: ids }, () => ids.forEach((id) => vergeet(id, "aan")));
    })
  );
}

export function zetHelderheid(hass, e, pct) {
  const id = e.entity_id;
  const p = Math.max(0, Math.round(pct));
  verwacht(id, "helderheid", p);
  const terug = () => vergeet(id, "helderheid");
  return p <= 0
    ? call(hass, "light", "turn_off", { entity_id: id }, terug)
    : call(hass, "light", "turn_on", { entity_id: id, brightness_pct: p }, terug);
}

export function zetKleurtemp(hass, e, kelvin) {
  const id = e.entity_id;
  const k = Math.round(kelvin);
  verwacht(id, "kelvin", k);
  return call(hass, "light", "turn_on", { entity_id: id, color_temp_kelvin: k }, () => vergeet(id, "kelvin"));
}

// Thermostaat: je ziet de nieuwe temperatuur meteen; de opdracht gaat pas als je 0,4 s niet meer tikt.
export function zetDoeltemp(hass, e, waarde) {
  const id = e.entity_id;
  const temperatuur = Math.round(waarde * 100) / 100; // 18.6 + 0.3 = 18.900000000000002

  verwacht(id, "temperatuur", temperatuur);
  straks(`${id}|temperatuur`, 400, () =>
    call(hass, "climate", "set_temperature", { entity_id: id, temperature: temperatuur }, () => vergeet(id, "temperatuur"))
  );
}

export function zetModus(hass, e, modus) {
  const id = e.entity_id;
  verwacht(id, "modus", modus);
  return call(hass, "climate", "set_hvac_mode", { entity_id: id, hvac_mode: modus }, () => vergeet(id, "modus"));
}

export function zetPositie(hass, e, positie) {
  const id = e.entity_id;
  const p = Math.round(positie);
  verwacht(id, "positie", p);
  return call(hass, "cover", "set_cover_position", { entity_id: id, position: p }, () => vergeet(id, "positie"));
}

export function speelPauze(hass, e) {
  const id = e.entity_id;
  verwacht(id, "speelt", e.state !== "playing");
  return call(hass, "media_player", "media_play_pause", { entity_id: id }, () => vergeet(id, "speelt"));
}
export const volgende = (hass, e) => call(hass, "media_player", "media_next_track", { entity_id: e.entity_id });
export const vorige = (hass, e) => call(hass, "media_player", "media_previous_track", { entity_id: e.entity_id });

export const activeerScene = (hass, e) => call(hass, "scene", "turn_on", { entity_id: e.entity_id });
