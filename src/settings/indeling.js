// Wijzigen van de vaste indeling (ruimtes, hun apparaten en extra onderdelen) vanuit Instellingen.
// Alles wordt in Home Assistant bewaard (zie store.js) en geldt meteen op alle toestellen.
//
// Zolang je niets wijzigt, komt de indeling uit config.js. Bij de eerste wijziging wordt die
// indeling overgenomen en vanaf dan in Home Assistant bewaard. "Startwaarden herstellen" zet
// alles terug naar config.js.
import { opgaveVan, ruimtes, heeftVasteIndeling, vasteIndeling } from "../hass/selectors.js";
import { bewaar } from "./store.js";

// Zonder vaste indeling (geen ruimtes in config.js): de huidige indeling op basis van de
// ruimtes in Home Assistant overnemen als beginpunt.
function uitHomeAssistant(hass) {
  return ruimtes(hass, { ookVerborgen: true }).map((r) => ({
    id: r.id,
    naam: r.naam,
    thermostaat: r.klimaat?.entity_id ?? null,
    temperatuur: r.temperatuur?.entity_id ?? null,
    vochtigheid: r.vochtigheid?.entity_id ?? null,
    apparaten: [...r.apparaten, ...r.gordijnen].map((e) => ({ entity: e.entity_id })),
    onderdelen: [],
  }));
}

// fn krijgt een kopie van de hele indeling en geeft de nieuwe terug.
export function wijzigIndeling(hass, fn) {
  const basis = heeftVasteIndeling() ? vasteIndeling() : uitHomeAssistant(hass);
  return bewaar(hass, (w) => {
    const huidig = Array.isArray(w.ruimtes) ? w.ruimtes : basis;
    const netjes = huidig.map((r) => ({
      ...r,
      apparaten: (r.apparaten ?? []).map(opgaveVan),
      onderdelen: r.onderdelen ?? [],
    }));
    return { ...w, ruimtes: fn(netjes) };
  });
}

// Eén ruimte wijzigen: fn krijgt de ruimte en geeft hem gewijzigd terug.
export const wijzigRuimte = (hass, id, fn) =>
  wijzigIndeling(hass, (lijst) => lijst.map((r) => (r.id === id ? fn(r) : r)));

// "Nieuwe ruimte" → "nieuwe-ruimte", en "nieuwe-ruimte-2" als die al bestaat.
export function uniekId(tekst, bestaand) {
  const basis =
    tekst
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "ruimte";
  let id = basis;
  for (let n = 2; bestaand.includes(id); n++) id = `${basis}-${n}`;
  return id;
}

// Voegt een lege ruimte toe; geeft het id terug.
export function nieuweRuimte(hass) {
  const bestaand = [
    ...(heeftVasteIndeling() ? vasteIndeling() : uitHomeAssistant(hass)).map((r) => r.id),
    ...Object.keys(hass.areas ?? {}),
  ];
  const id = uniekId("nieuwe ruimte", bestaand);
  wijzigIndeling(hass, (lijst) => [...lijst, { id, naam: "Nieuwe ruimte", apparaten: [], onderdelen: [] }]);
  return id;
}

export const verwijderRuimte = (hass, id) => wijzigIndeling(hass, (lijst) => lijst.filter((r) => r.id !== id));

// Een apparaat hoort bij hooguit één ruimte. In een ruimte zetten haalt het uit de andere;
// naam en weergave (als lamp) gaan mee.
export function zetApparaat(hass, entity, naarRuimte) {
  return wijzigIndeling(hass, (lijst) => {
    const oud = lijst.flatMap((r) => r.apparaten).find((o) => o.entity === entity) ?? { entity };
    return lijst.map((r) => {
      const zonder = r.apparaten.filter((o) => o.entity !== entity);
      if (r.id !== naarRuimte) return { ...r, apparaten: zonder };
      const al = r.apparaten.some((o) => o.entity === entity);
      return { ...r, apparaten: al ? r.apparaten : [...zonder, oud] };
    });
  });
}

// Naam of weergave van een apparaat wijzigen (in welke ruimte het ook staat).
export const wijzigApparaat = (hass, entity, fn) =>
  wijzigIndeling(hass, (lijst) =>
    lijst.map((r) => ({ ...r, apparaten: r.apparaten.map((o) => (o.entity === entity ? fn(o) : o)) }))
  );

// In welke ruimte staat dit apparaat? (id, of null)
export const ruimteVanApparaat = (entity) =>
  vasteIndeling().find((r) => r.apparaten.some((o) => o.entity === entity))?.id ?? null;

// Extra onderdelen
export function nieuwOnderdeel(hass, ruimteId, onderdeel) {
  const id = `o${Date.now().toString(36)}`;
  wijzigRuimte(hass, ruimteId, (r) => ({ ...r, onderdelen: [...r.onderdelen, { id, ...onderdeel }] }));
  return id;
}
export const wijzigOnderdeel = (hass, ruimteId, id, fn) =>
  wijzigRuimte(hass, ruimteId, (r) => ({ ...r, onderdelen: r.onderdelen.map((o) => (o.id === id ? fn(o) : o)) }));
export const verwijderOnderdeel = (hass, ruimteId, id) =>
  wijzigRuimte(hass, ruimteId, (r) => ({ ...r, onderdelen: r.onderdelen.filter((o) => o.id !== id) }));

// De indeling zoals de instelschermen hem tonen (ook als er nog geen vaste indeling is).
export const indelingVoorBewerken = (hass) => (heeftVasteIndeling() ? vasteIndeling() : uitHomeAssistant(hass));
