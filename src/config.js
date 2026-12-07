// Vaste instellingen die in de code staan. Na een wijziging: npm run build en opnieuw kopiëren.
// De meeste keuzes (volgorde van ruimtes en blokken, temperatuur op de kaarten, weer,
// buitensensor) pas je aan in het dashboard zelf: het tandwiel rechtsboven (Instellingen).

export default {
  // Naam in de begroeting. Leeg = voornaam van wie er is ingelogd (dus "Goedemiddag, Lisa" voor Lisa).
  voornaam: "",

  // Eigen icoon per ruimte, bijv. { zolder: Archive } (import uit "@phosphor-icons/react").
  // Zonder opgave raadt het dashboard een icoon op basis van de naam.
  ruimteIconen: {},

  // Vaste beginindeling van de ruimtes in de carrousel (optioneel).
  //
  // Leeg (ruimtes: []) = het dashboard deelt alles zelf in op basis van de ruimtes in Home Assistant
  // (Instellingen > Gebieden). Meestal is dat genoeg: de rest stel je in onder het tandwiel.
  //
  // Per ruimte:
  //   id            korte naam zonder spaties (voor volgorde/verbergen in Instellingen)
  //   naam          zoals op de kaart
  //   thermostaat   climate-entiteit (optioneel)
  //   temperatuur   sensor voor de temperatuur op de kaart (optioneel; anders die van de thermostaat)
  //   vochtigheid   sensor voor de luchtvochtigheid op de kaart (optioneel)
  //   apparaten     lampen, schakelaars, ventilatoren, gordijnen. Een regel is een entity_id, of
  //                 { entity, naam, als: "lamp" } om een andere naam te tonen of een stekker als lamp
  //                 te laten zien (lampicoon, lampbalk).
  //
  // Voorbeeld:
  //   ruimtes: [
  //     {
  //       id: "woonkamer",
  //       naam: "Woonkamer",
  //       thermostaat: "climate.woonkamer",
  //       apparaten: ["light.woonkamer", { entity: "switch.stekker_tv", naam: "TV-lamp", als: "lamp" }],
  //     },
  //     { id: "keuken", naam: "Keuken", apparaten: ["light.keuken"] },
  //   ],
  ruimtes: [],
};
