// Onderdelen die je via Instellingen › een ruimte › "Onderdeel toevoegen" onder een ruimte zet.
//
// Zelf een soort onderdeel toevoegen? Zet hier een regel bij (en bouw en kopieer het dashboard):
//   sleutel: {
//     naam, uitleg, icon, tint,          zo staat het in de lijst om uit te kiezen
//     past: (entity) => true/false,      welke entiteiten je kunt kiezen (weglaten = geen entiteit nodig)
//     titel: true,                       of je er zelf een titel bij kunt zetten
//     widget: true,                      in het raster van widgets (2 naast elkaar), anders over de hele breedte
//     toon: ({ entity, titel, hass }) => <JouwComponent ... />,
//   }
// De sleutel wordt bewaard; verander hem dus niet meer als het onderdeel al ergens staat.
import {
  ChartBar, Clock, CloudSun, Gauge, Lightbulb, Lightning, MusicNotes, Power, Rows, Thermometer, ToggleRight, Users,
} from "@phosphor-icons/react";
import Glass from "../components/Glass/Glass.jsx";
import WeatherWidget from "../components/WeatherWidget/WeatherWidget.jsx";
import WeatherTile from "../components/WeatherTile/WeatherTile.jsx";
import EnergyWidget from "../components/EnergyWidget/EnergyWidget.jsx";
import ThermoRingWidget from "../components/ThermoRingWidget/ThermoRingWidget.jsx";
import ThermostatCard from "../components/ThermostatCard/ThermostatCard.jsx";
import MiniPlayer from "../components/MiniPlayer/MiniPlayer.jsx";
import MediaWidget from "../components/MediaWidget/MediaWidget.jsx";
import CoverBar from "../components/CoverBar/CoverBar.jsx";
import LightCard from "../components/LightCard/LightCard.jsx";
import EntityRow from "../components/EntityRow/EntityRow.jsx";
import StatCard from "../components/StatCard/StatCard.jsx";
import BigClock from "../components/BigClock/BigClock.jsx";
import Presence from "../components/Presence/Presence.jsx";
import RoomTemperatures from "../components/RoomTemperatures/RoomTemperatures.jsx";
import ActiveDevices from "../components/ActiveDevices/ActiveDevices.jsx";
import { domeinVan, getalNL, naam } from "../hass/selectors.js";

const domein = (...d) => (e) => d.includes(domeinVan(e.entity_id));
const isGetal = (e) => !isNaN(parseFloat(e.state));
const metKlasse = (klasse) => (e) => domeinVan(e.entity_id) === "sensor" && e.attributes.device_class === klasse;

export const ONDERDELEN = {
  weer: {
    naam: "Weer", uitleg: "Temperatuur en weertype", icon: CloudSun, tint: "blue",
    past: domein("weather"), titel: true, widget: true,
    toon: ({ entity, titel }) => <WeatherWidget entity={entity} title={titel || naam(entity)} />,
  },
  weerBreed: {
    naam: "Weer (breed)", uitleg: "Met luchtvochtigheid en wind", icon: CloudSun, tint: "indigo",
    past: domein("weather"), widget: true,
    toon: ({ entity }) => <WeatherTile entity={entity} size="m" />,
  },
  meetwaarde: {
    naam: "Meetwaarde", uitleg: "Eén getal van een sensor, bijv. CO₂", icon: Gauge, tint: "teal",
    past: (e) => domeinVan(e.entity_id) === "sensor" && isGetal(e), titel: true, widget: true,
    toon: ({ entity, titel }) => (
      <StatCard
        icon={Gauge}
        tone="teal"
        value={`${getalNL(parseFloat(entity.state))}${entity.attributes.unit_of_measurement ? ` ${entity.attributes.unit_of_measurement}` : ""}`}
        label={titel || naam(entity)}
      />
    ),
  },
  stroom: {
    naam: "Stroomverbruik", uitleg: "Vermogen nu, als ring", icon: Lightning, tint: "green",
    past: metKlasse("power"), titel: true, widget: true,
    toon: ({ entity, titel }) => <EnergyWidget entity={entity} title={titel || undefined} />,
  },
  thermostaatRing: {
    naam: "Thermostaat (klein)", uitleg: "Ring met − en +", icon: Thermometer, tint: "orange",
    past: domein("climate"), titel: true, widget: true,
    toon: ({ entity, titel }) => <ThermoRingWidget entity={entity} name={titel || naam(entity)} />,
  },
  thermostaat: {
    naam: "Thermostaat", uitleg: "Grote kaart met modus", icon: Thermometer, tint: "red",
    past: domein("climate"), titel: true,
    toon: ({ entity, titel }) => <ThermostatCard entity={entity} name={titel || naam(entity)} />,
  },
  muziek: {
    naam: "Mediaspeler", uitleg: "Wat er speelt, met afspelen", icon: MusicNotes, tint: "pink",
    past: domein("media_player"),
    toon: ({ entity }) => <MiniPlayer entity={entity} />,
  },
  muziekGroot: {
    naam: "Mediaspeler (groot)", uitleg: "Met hoes, vorige en volgende", icon: MusicNotes, tint: "purple",
    past: domein("media_player"),
    toon: ({ entity }) => <MediaWidget entity={entity} />,
  },
  lamp: {
    naam: "Lamp", uitleg: "Dimbalk en warm/koel wit", icon: Lightbulb, tint: "yellow",
    past: domein("light"), titel: true,
    toon: ({ entity, titel }) => <LightCard entity={entity} name={titel || naam(entity)} />,
  },
  gordijn: {
    naam: "Gordijn of rolluik", uitleg: "Schuif om te openen of te sluiten", icon: Rows, tint: "teal",
    past: domein("cover"), titel: true,
    toon: ({ entity, titel }) => <CoverBar entity={entity} name={titel || naam(entity)} />,
  },
  regel: {
    naam: "Regel met schakelaar", uitleg: "Voor elk apparaat, zoals in Instellingen", icon: ToggleRight, tint: "green",
    past: domein("light", "switch", "fan", "cover", "climate", "media_player", "input_boolean"), titel: true,
    toon: ({ entity, titel }) => (
      <Glass className="entity-rows">
        <EntityRow entity={entity} name={titel || naam(entity)} />
      </Glass>
    ),
  },
  klok: {
    naam: "Klok", uitleg: "Grote klok met datum en weer", icon: Clock, tint: "gray",
    toon: () => (
      <Glass className="onderdeel-los">
        <BigClock />
      </Glass>
    ),
  },
  thuis: {
    naam: "Wie is er thuis", uitleg: "De personen uit Home Assistant", icon: Users, tint: "orange",
    toon: () => (
      <Glass className="onderdeel-los">
        <Presence />
      </Glass>
    ),
  },
  kamers: {
    naam: "Temperatuur per kamer", uitleg: "Alle ruimtes onder elkaar", icon: ChartBar, tint: "indigo",
    titel: true, widget: true,
    toon: ({ titel }) => <RoomTemperatures title={titel || "Kamers"} />,
  },
  aan: {
    naam: "Wat staat er aan", uitleg: "Tik om uit te zetten; leeg als alles uit is", icon: Power, tint: "yellow",
    toon: () => <ActiveDevices />,
  },
};

// Eerste entiteit die past, als beginwaarde bij een nieuw onderdeel.
export function eersteDiePast(hass, soort) {
  if (!soort.past) return null;
  return Object.values(hass.states).find(soort.past)?.entity_id ?? null;
}

// Zet de onderdelen van een ruimte neer. Widgets die na elkaar komen, gaan samen in een raster.
export function toonOnderdelen(hass, onderdelen) {
  const groepen = [];
  for (const o of onderdelen) {
    const soort = ONDERDELEN[o.type];
    if (!soort) continue;
    const entity = o.entity ? hass.states[o.entity] : undefined;
    if (soort.past && !entity) continue; // entiteit bestaat (nog) niet
    const inhoud = soort.toon({ entity, titel: o.titel, hass });
    if (!inhoud) continue;
    const laatste = groepen[groepen.length - 1];
    if (soort.widget && laatste?.widgets) laatste.items.push({ id: o.id, inhoud });
    else groepen.push({ widgets: Boolean(soort.widget), items: [{ id: o.id, inhoud }] });
  }
  return groepen;
}
