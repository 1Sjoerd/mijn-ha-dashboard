// Startwaarden van de instellingen. Je past ze aan in het dashboard zelf
// (het tandwiel rechtsboven (Instellingen)); daar opgeslagen keuzes gaan altijd voor.

export const BLOKKEN = {
  thermostaat: "Thermostaat",
  scenes: "Scènes",
  apparaten: "Lampen en apparaten",
  gordijnen: "Gordijnen",
  onderdelen: "Extra onderdelen",
};

export default {
  // Vaste indeling: welke ruimtes er zijn, met hun apparaten en extra onderdelen. Wordt bewaard
  // zodra je in Instellingen een ruimte of apparaat wijzigt. null = de indeling uit config.js.
  // [{ id, naam, icoon, thermostaat, temperatuur, vochtigheid,
  //    apparaten: [{ entity, naam, als }], onderdelen: [{ id, type, entity, titel }] }]
  ruimtes: null,

  // Volgorde van ruimtes (area_id). Niet genoemde ruimtes komen daarna, op alfabet.
  ruimteVolgorde: [],
  // Ruimtes die nergens in het dashboard verschijnen.
  verborgenRuimtes: [],

  // Weer-entiteit; null = de eerste die er is.
  weer: null,
  // Sensor voor de buitentemperatuur; null = geen (dan telt hij niet mee als "binnen").
  buitenTemperatuur: null,

  carrousel: {
    // Temperatuur en luchtvochtigheid op de ruimtekaarten, met uitzonderingen per ruimte.
    temperatuur: true,
    zonderTemperatuur: [],
    vochtigheid: true,
    zonderVochtigheid: [],
    // Blokken onder de kaarten: volgorde en welke uit staan.
    blokken: ["thermostaat", "scenes", "apparaten", "gordijnen", "onderdelen"],
    verborgenBlokken: [],
  },
};
