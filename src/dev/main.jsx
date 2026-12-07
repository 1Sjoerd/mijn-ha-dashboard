import "../panel.jsx";
import { areas, beginStates, devices, entities, SCENES } from "./mockHass.js";

// Voeg ?gast toe aan het adres om te zien wat een niet-beheerder ziet.
const GEBRUIKER = new URLSearchParams(location.search).has("gast")
  ? { name: "Lisa", is_admin: false }
  : { name: "Sjoerd", is_admin: true };

// Testmodus: speelt Home Assistant na, zodat je zonder echte installatie kunt ontwerpen.
let states = beginStates;

const el = document.createElement("mijn-dashboard");
document.body.appendChild(el);

function wijzig(id, wijzigingen) {
  const cur = states[id];
  if (!cur || cur.state === "unavailable") return;
  const { state = cur.state, ...attrs } = wijzigingen;
  states = { ...states, [id]: { ...cur, state, attributes: { ...cur.attributes, ...attrs } } };
}

// Een echt huis reageert niet meteen: lampen dimmen geleidelijk, een thermostaat in de cloud doet er
// seconden over en een rolluik beweegt. Dat bootsen we hier na, zodat je het verspringen van de
// bediening ook in de testmodus ziet. ?snel in het adres zet alles weer direct.
const TRAAG = new URLSearchParams(location.search).has("snel") ? 0 : 1;
// Net als echt: opdrachten voor één apparaat komen op volgorde aan (een latere nooit vóór een eerdere).
const volgorde = {};
let huidigId = null;
function later(ms, fn) {
  if (!TRAAG) return fn(), update();
  const id = huidigId;
  const moment = Math.max(Date.now() + ms * TRAAG, (volgorde[id] ?? 0) + 1);
  volgorde[id] = moment;
  setTimeout(() => (fn(), update()), moment - Date.now());
}
const bewegend = {}; // rolluik-id -> interval

function callService(domain, service, data = {}) {
  const ids = [].concat(data.entity_id ?? []);
  for (const id of ids) {
    const cur = states[id];
    if (!cur) continue;
    const aan = cur.state === "on";
    huidigId = id;
    switch (`${domain}.${service}`) {
      case "light.turn_on": {
        const extra = {};
        if (data.brightness_pct != null) extra.brightness = Math.round(data.brightness_pct * 2.55);
        if (data.color_temp_kelvin != null) extra.color_temp_kelvin = data.color_temp_kelvin;
        // Eerst een tussenstand (zoals een lamp met een overgang), dan de eindstand.
        const van = aan ? cur.attributes.brightness ?? 255 : 0;
        if (extra.brightness != null)
          later(350, () => wijzig(id, { state: "on", brightness: Math.round((van + extra.brightness) / 2) }));
        // Lampen rekenen in mireds: de kelvin komt iets anders terug dan gestuurd.
        if (extra.color_temp_kelvin != null) extra.color_temp_kelvin = Math.round(1e6 / Math.round(1e6 / extra.color_temp_kelvin));
        later(900, () => wijzig(id, { state: "on", ...extra }));
        break;
      }
      case "climate.set_temperature":
        later(3000, () =>
          wijzig(id, { temperature: data.temperature, hvac_action: data.temperature > cur.attributes.current_temperature ? "heating" : "idle" })
        );
        break;
      case "climate.set_hvac_mode":
        later(1500, () => wijzig(id, { state: data.hvac_mode, hvac_action: data.hvac_mode === "off" ? "off" : "idle" }));
        break;
      case "cover.set_cover_position":
      case "cover.open_cover":
      case "cover.close_cover": {
        const doel = service === "open_cover" ? 100 : service === "close_cover" ? 0 : data.position;
        clearInterval(bewegend[id]);
        if (!TRAAG) {
          wijzig(id, { state: doel > 0 ? "open" : "closed", current_position: doel });
          break;
        }
        // Het rolluik beweegt 5% per 300 ms.
        later(300, () => {
          bewegend[id] = setInterval(() => {
            const nu = states[id].attributes.current_position ?? 0;
            const stap = Math.sign(doel - nu) * Math.min(5, Math.abs(doel - nu));
            const pos = nu + stap;
            const klaar = pos === doel;
            if (klaar) clearInterval(bewegend[id]);
            wijzig(id, { state: klaar ? (doel > 0 ? "open" : "closed") : doel > nu ? "opening" : "closing", current_position: pos });
            update();
          }, 300);
        });
        break;
      }
      case "media_player.media_play_pause":
        later(600, () => wijzig(id, { state: cur.state === "playing" ? "paused" : "playing" }));
        break;
      case "scene.turn_on":
        later(500, () => {
          for (const [doel, w] of Object.entries(SCENES[id] ?? {})) wijzig(doel, w);
          wijzig(id, { state: new Date().toISOString() });
        });
        break;
      default:
        later(500, () => {
          if (service === "toggle") wijzig(id, { state: aan ? "off" : "on" });
          else if (service === "turn_on") wijzig(id, { state: "on" });
          else if (service === "turn_off") wijzig(id, { state: "off" });
        });
    }
  }
  return new Promise((r) => setTimeout(r, 80 * TRAAG));
}

// Nagebootste gedeelde opslag van Home Assistant ("frontend system data"), bewaard in deze browser.
// ?oud in het adres doet alsof Home Assistant ouder is dan 2025.12 (dan bestaat deze opslag niet).
const OUD = new URLSearchParams(location.search).has("oud");
const OPSLAG = "mock-system-data";
const BEGIN_OPSLAG = {
  // Alsof je dit al eens hebt ingesteld:
  mijn_dashboard: {
    ruimteVolgorde: ["woonkamer", "keuken", "slaapkamer", "badkamer", "kantoor", "tuin"],
    weer: "weather.thuis",
    buitenTemperatuur: "sensor.temp_buiten",
  },
};
const systeemData = (() => {
  try {
    return JSON.parse(localStorage.getItem(OPSLAG)) ?? BEGIN_OPSLAG;
  } catch {
    return BEGIN_OPSLAG;
  }
})();
const abonnees = new Map(); // sleutel -> Set(callback)
const teOud = () => Promise.reject({ code: "unknown_command", message: "Unknown command." });

const connection = {
  subscribeMessage(callback, msg) {
    if (OUD) return teOud();
    if (msg.type !== "frontend/subscribe_system_data") return Promise.reject(new Error("niet nagebootst"));
    if (!abonnees.has(msg.key)) abonnees.set(msg.key, new Set());
    abonnees.get(msg.key).add(callback);
    setTimeout(() => callback({ value: systeemData[msg.key] ?? null }), 200);
    return Promise.resolve(async () => abonnees.get(msg.key).delete(callback));
  },
};

function zetSysteemData({ key, value }) {
  if (OUD) return teOud();
  if (!GEBRUIKER.is_admin) return Promise.reject({ code: "unauthorized", message: "Unauthorized" });
  systeemData[key] = value;
  try {
    localStorage.setItem(OPSLAG, JSON.stringify(systeemData));
  } catch {
    /* geen opslag: alleen deze sessie */
  }
  abonnees.get(key)?.forEach((cb) => cb({ value }));
  if (key === "core") setTimeout(update, 60);
  return new Promise((r) => setTimeout(() => r(null), 120));
}

// Gebruikersdata van Home Assistant (hier alleen "core", voor de startpagina); alleen in deze sessie.
const gebruikerData = {};
function zetGebruikerData({ key, value }) {
  gebruikerData[key] = value;
  setTimeout(update, 60);
  return new Promise((r) => setTimeout(() => r(null), 120));
}

function callWS(msg) {
  if (msg.type === "frontend/set_system_data") return zetSysteemData(msg);
  if (msg.type === "frontend/set_user_data") return zetGebruikerData(msg);
  if (msg.type === "frontend/get_system_data") return OUD ? teOud() : Promise.resolve({ value: systeemData[msg.key] ?? null });
  if (msg.type !== "history/history_during_period") return Promise.reject(new Error("niet nagebootst"));
  // Nep-geschiedenis: een golvende lijn rond de huidige waarde (24 uur, elk kwartier).
  const res = {};
  for (const id of msg.entity_ids) {
    const nu = parseFloat(states[id]?.state);
    if (isNaN(nu)) continue;
    let zaad = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
    const ruis = () => ((zaad = (zaad * 9301 + 49297) % 233280) / 233280 - 0.5);
    res[id] = Array.from({ length: 97 }, (_, i) => ({
      s: String(i === 96 ? nu : nu + Math.sin((i / 96) * Math.PI * 2 + zaad) * nu * 0.05 + ruis() * nu * 0.006),
    }));
  }
  return new Promise((r) => setTimeout(() => r(res), 150));
}

// Net als in Home Assistant: het adres bepaalt de route (prefix "" i.p.v. "/thuis").
function update() {
  el.narrow = window.innerWidth < 870;
  el.route = { prefix: "", path: location.pathname === "/" ? "" : location.pathname };
  el.panel = { url_path: "thuis" };
  el.hass = {
    states, areas, devices, entities, user: GEBRUIKER, callService, callWS, connection,
    userData: gebruikerData.core ?? {}, systemData: systeemData.core ?? {},
  };
}

update();
window.addEventListener("resize", update);
window.addEventListener("popstate", update);
window.addEventListener("location-changed", update);
el.addEventListener("hass-toggle-menu", () => console.info("[testmodus] zijbalk zou nu openen"));

// ---- Knop naar de galerij met alle componenten (alleen in de testmodus) ----
const knop = document.createElement("button");
knop.className = "dev-knop";
document.body.appendChild(knop);
const toonKnop = () => {
  knop.textContent = location.pathname.startsWith("/componenten") ? "‹ Dashboard" : "Componenten ›";
};
knop.addEventListener("click", () => {
  history.pushState(null, "", location.pathname.startsWith("/componenten") ? "/" : "/componenten");
  update();
  toonKnop();
});
window.addEventListener("popstate", toonKnop);
window.addEventListener("location-changed", toonKnop);
toonKnop();
