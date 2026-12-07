// Gewenste standen die Home Assistant nog niet heeft bevestigd.
//
// Tik je een lamp aan of schuif je de thermostaat, dan toont het dashboard meteen de nieuwe stand.
// Die blijft staan tot het apparaat hem echt heeft bereikt. Tussenstanden worden genegeerd:
// een lamp die langzaam opdimt (20 → 45 → 80%) of een rolluik dat onderweg is, laat de bediening
// dus niet verspringen. Lukt het niet (Home Assistant geeft een fout, of het duurt te lang),
// dan verschijnt weer de echte stand.
//
// Dit werkt voor alle onderdelen tegelijk: HassContext legt deze standen over hass.states heen,
// dus een lamp die op drie plekken staat, klopt op alle drie.

const domeinVan = (id) => id.split(".")[0];

// Hoe lang we wachten tot een apparaat de stand bereikt (ms).
const WACHT = { climate: 20000, cover: 10000 };
const WACHT_STANDAARD = 6000;
const NA_BEWEGEN = 5000; // een rolluik dat nog beweegt, krijgt telkens 5 s extra…
const HOOGSTENS = 120000; // …maar nooit langer dan 2 minuten in totaal

// Hoe je ziet dat een stand bereikt is, en hoe hij over de echte toestand heen gaat.
const SOORTEN = {
  aan: {
    bereikt: (e, w) => (e.state === "on") === w,
    leg: (e, w) => ({ state: w ? "on" : "off" }),
  },
  helderheid: {
    bereikt: (e, w) =>
      w <= 0 ? e.state === "off" : e.state === "on" && Math.abs((e.attributes.brightness ?? 255) / 2.55 - w) <= 1.5,
    leg: (e, w) => (w <= 0 ? { state: "off" } : { state: "on", attributes: { brightness: Math.round(w * 2.55) } }),
  },
  kelvin: {
    // Lampen rekenen intern in mireds; dan komt 2750 K bijvoorbeeld terug als 2747 K.
    bereikt: (e, w) => Math.abs((e.attributes.color_temp_kelvin ?? 0) - w) <= Math.max(60, w * 0.02),
    leg: (e, w) => ({ attributes: { color_temp_kelvin: w } }),
  },
  temperatuur: {
    bereikt: (e, w) => Math.abs((e.attributes.temperature ?? NaN) - w) < 0.05,
    leg: (e, w) => ({ attributes: { temperature: w } }),
  },
  modus: {
    bereikt: (e, w) => e.state === w,
    leg: (e, w) => ({ state: w }),
  },
  positie: {
    bereikt: (e, w) =>
      Math.abs((e.attributes.current_position ?? NaN) - w) <= 1 && e.state !== "opening" && e.state !== "closing",
    // De echte positie blijft beschikbaar (_echtePositie), zodat de schuif kan tonen waar hij nu is.
    leg: (e, w) => ({
      state: w > 0 ? "open" : "closed",
      attributes: { current_position: w, _echtePositie: e.attributes.current_position ?? 0 },
    }),
  },
  speelt: {
    bereikt: (e, w) => (e.state === "playing") === w,
    leg: (e, w) => ({ state: w ? "playing" : "paused" }),
  },
};

// Elkaar uitsluitende standen: een nieuwe helderheid vervangt een openstaand "aan/uit", en andersom.
const VERVANGT = { aan: ["helderheid"], helderheid: ["aan"] };

let gewenst = {}; // entity_id -> { soort: { waarde, tot, begin } }
let versie = 0;
const luisteraars = new Set();
function gewijzigd() {
  versie++;
  luisteraars.forEach((f) => f());
  plan();
}
export const subscribe = (f) => (luisteraars.add(f), () => luisteraars.delete(f));
export const getVersie = () => versie;

// Na afloop van de wachttijd de gewenste stand loslaten.
let timer = null;
function plan() {
  clearTimeout(timer);
  const eerste = Math.min(Infinity, ...Object.values(gewenst).flatMap((s) => Object.values(s).map((g) => g.tot)));
  if (eerste !== Infinity) timer = setTimeout(verloop, Math.max(0, eerste - Date.now()) + 20);
}
function verloop() {
  const nu = Date.now();
  let iets = false;
  for (const [id, soorten] of Object.entries(gewenst)) {
    for (const [soort, g] of Object.entries(soorten)) {
      if (g.tot <= nu) {
        delete soorten[soort];
        iets = true;
      }
    }
    if (!Object.keys(soorten).length) delete gewenst[id];
  }
  if (iets) {
    gewenst = { ...gewenst };
    gewijzigd();
  } else plan();
}

// Een nieuwe gewenste stand: toont hem meteen.
export function verwacht(entityId, soort, waarde) {
  const nu = Date.now();
  const huidig = { ...(gewenst[entityId] ?? {}) };
  for (const s of VERVANGT[soort] ?? []) delete huidig[s];
  huidig[soort] = { waarde, begin: nu, tot: nu + (WACHT[domeinVan(entityId)] ?? WACHT_STANDAARD) };
  gewenst = { ...gewenst, [entityId]: huidig };
  gewijzigd();
}

// Weer de echte stand tonen (bijv. als Home Assistant een fout gaf).
export function vergeet(entityId, soort) {
  if (!gewenst[entityId]?.[soort]) return;
  const { [soort]: _weg, ...rest } = gewenst[entityId];
  const { [entityId]: _ook, ...anderen } = gewenst;
  gewenst = Object.keys(rest).length ? { ...anderen, [entityId]: rest } : anderen;
  gewijzigd();
}

// Bij elke nieuwe toestand uit Home Assistant: wat bereikt is, loslaten.
export function controleer(states) {
  const nu = Date.now();
  let iets = false;
  const nieuw = {};
  for (const [id, soorten] of Object.entries(gewenst)) {
    const e = states?.[id];
    const blijft = {};
    for (const [soort, g] of Object.entries(soorten)) {
      if (!e || e.state === "unavailable" || SOORTEN[soort].bereikt(e, g.waarde)) {
        iets = true;
        continue;
      }
      // Beweegt het rolluik nog? Dan nog even geduld.
      if (soort === "positie" && (e.state === "opening" || e.state === "closing")) {
        const tot = Math.min(g.begin + HOOGSTENS, Math.max(g.tot, nu + NA_BEWEGEN));
        if (tot !== g.tot) {
          blijft[soort] = { ...g, tot };
          continue;
        }
      }
      blijft[soort] = g;
    }
    if (Object.keys(blijft).length) nieuw[id] = blijft;
  }
  if (iets) {
    gewenst = nieuw;
    gewijzigd();
  } else {
    gewenst = nieuw;
    plan();
  }
}

// hass met de gewenste standen eroverheen. Alleen de betrokken entiteiten krijgen een nieuw object.
export function metGewenst(hass) {
  if (!hass?.states || !Object.keys(gewenst).length) return hass;
  const states = { ...hass.states };
  for (const [id, soorten] of Object.entries(gewenst)) {
    const echt = hass.states[id];
    if (!echt) continue;
    let e = echt;
    for (const [soort, g] of Object.entries(soorten)) {
      const { state, attributes } = SOORTEN[soort].leg(echt, g.waarde);
      e = { ...e, state: state ?? e.state, attributes: attributes ? { ...e.attributes, ...attributes } : e.attributes };
    }
    states[id] = e;
  }
  return { ...hass, states };
}
