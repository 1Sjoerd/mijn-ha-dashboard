import { useEffect, useSyncExternalStore } from "react";
import STANDAARD, { BLOKKEN } from "./standaard.js";

// De instellingen staan in Home Assistant zelf ("frontend system data", sinds HA 2025.12):
// iedereen in huis leest ze, alleen beheerders mogen ze wijzigen.
const SLEUTEL = "mijn_dashboard";

const lijst = (v, standaard) => (Array.isArray(v) ? v : standaard);
const keuze = (v, standaard) => (v === undefined ? standaard : v);

// Opgeslagen waarden over de startwaarden heen leggen. Onbekende of ontbrekende
// velden vallen terug op de startwaarde, zodat een oudere opslag blijft werken.
function samenvoegen(o = {}) {
  const c = o.carrousel ?? {};
  const S = STANDAARD.carrousel;
  const blokken = lijst(c.blokken, S.blokken).filter((b) => b in BLOKKEN);
  for (const b of Object.keys(BLOKKEN)) if (!blokken.includes(b)) blokken.push(b);
  return {
    ruimtes: Array.isArray(o.ruimtes)
      ? o.ruimtes.filter((r) => r && typeof r.id === "string")
      : STANDAARD.ruimtes,
    ruimteVolgorde: lijst(o.ruimteVolgorde, STANDAARD.ruimteVolgorde),
    verborgenRuimtes: lijst(o.verborgenRuimtes, STANDAARD.verborgenRuimtes),
    weer: keuze(o.weer, STANDAARD.weer),
    buitenTemperatuur: keuze(o.buitenTemperatuur, STANDAARD.buitenTemperatuur),
    carrousel: {
      temperatuur: keuze(c.temperatuur, S.temperatuur),
      zonderTemperatuur: lijst(c.zonderTemperatuur, S.zonderTemperatuur),
      vochtigheid: keuze(c.vochtigheid, S.vochtigheid),
      zonderVochtigheid: lijst(c.zonderVochtigheid, S.zonderVochtigheid),
      blokken,
      verborgenBlokken: lijst(c.verborgenBlokken, S.verborgenBlokken),
    },
  };
}

// De laatst bekende instellingen ook op het toestel bewaren, zodat het dashboard
// bij openen meteen goed staat en niet eerst even met de startwaarden verschijnt.
const CACHE = "mijn-dashboard-instellingen";
function uitCache() {
  try {
    const v = localStorage.getItem(CACHE);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}
function naarCache(waarden) {
  try {
    localStorage.setItem(CACHE, JSON.stringify(waarden));
  } catch {
    /* geen opslag beschikbaar: dan alleen even wachten bij openen */
  }
}

// status: "laden" | "klaar" | "te-oud" (HA ouder dan 2025.12) | "fout"
// bekend: er zijn instellingen om te tonen (uit Home Assistant of uit het toestel).
const cache = uitCache();
let toestand = { waarden: samenvoegen(cache ?? {}), status: "laden", fout: null, bekend: cache !== null };
const luisteraars = new Set();
function zet(deel) {
  toestand = { ...toestand, ...deel };
  luisteraars.forEach((f) => f());
}
const subscribe = (f) => (luisteraars.add(f), () => luisteraars.delete(f));

// Voor gewone functies (selectors): de huidige instellingen.
export const instellingen = () => toestand.waarden;

// Voor componenten: tekent opnieuw zodra de instellingen veranderen.
export const useInstellingen = () => useSyncExternalStore(subscribe, () => toestand);

const isTeOud = (err) => err?.code === "unknown_command";

// Eén keer bovenin de app: luistert naar wijzigingen in Home Assistant,
// zodat een aanpassing op je telefoon meteen ook op de tablet zichtbaar is.
export function useInstellingenSync(hass) {
  const connection = hass?.connection;
  useEffect(() => {
    if (!connection) return;
    let stop;
    let weg = false;
    connection
      .subscribeMessage((ev) => {
        const waarden = samenvoegen(ev?.value ?? {});
        naarCache(waarden);
        zet({ waarden, status: "klaar", fout: null, bekend: true });
      }, {
        type: "frontend/subscribe_system_data",
        key: SLEUTEL,
      })
      .then((unsub) => (weg ? unsub() : (stop = unsub)))
      .catch((err) => {
        console.warn("Instellingen laden mislukt", err);
        zet({ status: isTeOud(err) ? "te-oud" : "fout", fout: err?.message ?? String(err), bekend: true });
      });
    // Geen antwoord? Dan na 3 seconden toch tonen, met de startwaarden.
    const wacht = setTimeout(() => {
      if (toestand.status === "laden") zet({ status: "fout", fout: "geen antwoord van Home Assistant", bekend: true });
    }, 3000);
    return () => {
      weg = true;
      clearTimeout(wacht);
      stop?.();
    };
  }, [connection]);
}

// Wijzigt één of meer instellingen en bewaart ze in Home Assistant.
// wijzig: functie die de huidige waarden krijgt en de nieuwe teruggeeft.
export async function bewaar(hass, wijzig) {
  const vorige = toestand.waarden;
  const nieuw = samenvoegen(wijzig(structuredClone(vorige)));
  zet({ waarden: nieuw }); // meteen tonen, niet wachten op Home Assistant
  try {
    await hass.callWS({ type: "frontend/set_system_data", key: SLEUTEL, value: nieuw });
    zet({ status: "klaar", fout: null });
  } catch (err) {
    console.error("Instellingen opslaan mislukt", err);
    zet({ waarden: vorige, status: isTeOud(err) ? "te-oud" : "fout", fout: err?.message ?? String(err) });
  }
}

// Terug naar de startwaarden (de opslag in Home Assistant wordt leeggemaakt).
export const herstel = (hass) => bewaar(hass, () => ({}));
