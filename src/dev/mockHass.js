// Nep-Home Assistant voor `npm run dev`. Vervang dit gerust door je eigen kamers en apparaten.
const e = (entity_id, state, attributes = {}, reg = {}) => ({ entity_id, state, attributes, reg });

const CT = { supported_color_modes: ["color_temp"], color_mode: "color_temp", min_color_temp_kelvin: 2200, max_color_temp_kelvin: 6500 };
const DIM = { supported_color_modes: ["brightness"], color_mode: "brightness" };
const ONOFF = { supported_color_modes: ["onoff"], color_mode: "onoff" };

const LIJST = [
  // Zoals in het echte huis (zie ruimtes in config.js): deze hebben in HA geen ruimte.
  e("light.woonkamer_lamp", "on", { friendly_name: "Woonkamer Lamp", brightness: 166, color_temp_kelvin: 2700, ...CT }),
  e("light.eettafel_lamp", "off", { friendly_name: "Eettafel Lamp", ...CT }),
  e("switch.woonkamer_1_grillplats_plug", "on", { friendly_name: "Woonkamer 1 GRILLPLATS plug", device_class: "outlet" }),
  e("light.gang_lamp", "off", { friendly_name: "Gang Lamp", ...CT }),
  e("light.kantoor_lamp", "on", { friendly_name: "Kantoor Lamp", brightness: 230, color_temp_kelvin: 4500, ...CT }),
  e("climate.smart_thermostat_x", "heat", { friendly_name: "Thermostaat", current_temperature: 18.2, current_humidity: 48, temperature: 18.6, hvac_modes: ["off", "heat"], hvac_action: "idle", min_temp: 5, max_temp: 30, target_temp_step: 0.1 }),
  e("sensor.smart_thermostat_x_temperatuur", "18.2", { friendly_name: "Thermostaat Temperatuur", device_class: "temperature", unit_of_measurement: "°C" }),
  e("sensor.smart_thermostat_x_luchtvochtigheid", "48", { friendly_name: "Thermostaat Luchtvochtigheid", device_class: "humidity", unit_of_measurement: "%" }),

  // Woonkamer
  e("light.woonkamer_plafond", "on", { friendly_name: "Woonkamer plafondlamp", brightness: 153, color_temp_kelvin: 2700, ...CT }, { area_id: "woonkamer" }),
  e("light.eettafel", "on", { friendly_name: "Eettafel", brightness: 204, color_temp_kelvin: 3000, ...CT }, { area_id: "woonkamer" }),
  e("light.leeslamp", "off", { friendly_name: "Leeslamp", ...DIM }, { area_id: "woonkamer" }),
  e("light.vloerlamp", "on", { friendly_name: "Vloerlamp", brightness: 110, color_temp_kelvin: 2400, ...CT }, { area_id: "woonkamer" }),
  e("switch.kerstboom", "on", { friendly_name: "Kerstboom" }, { area_id: "woonkamer" }),
  e("climate.woonkamer", "heat", { friendly_name: "Thermostaat", current_temperature: 21.4, temperature: 21.5, hvac_modes: ["off", "heat"], hvac_action: "heating", min_temp: 7, max_temp: 30, target_temp_step: 0.5 }, { area_id: "woonkamer" }),
  e("cover.woonkamer_gordijnen", "open", { friendly_name: "Woonkamer gordijnen", current_position: 70 }, { area_id: "woonkamer" }),
  e("media_player.woonkamer", "playing", { friendly_name: "Woonkamer speaker", media_title: "Strawberry Swing", media_artist: "Coldplay", volume_level: 0.35 }, { area_id: "woonkamer" }),
  // Keuken
  e("light.keuken_spots", "off", { friendly_name: "Keuken spots", ...DIM }, { area_id: "keuken" }),
  e("light.keuken_kastjes", "on", { friendly_name: "Keuken kastverlichting", ...ONOFF }, { area_id: "keuken" }),
  e("switch.koffiezetapparaat", "off", { friendly_name: "Koffiezetapparaat" }, { device_id: "koffie" }),
  // Slaapkamer
  e("light.slaapkamer", "off", { friendly_name: "Slaapkamer plafondlamp", ...CT }, { area_id: "slaapkamer" }),
  e("light.nachtlampje", "off", { friendly_name: "Nachtlampje", ...DIM }, { area_id: "slaapkamer" }),
  e("climate.slaapkamer", "heat", { friendly_name: "Slaapkamer radiator", current_temperature: 18.9, temperature: 18, hvac_modes: ["off", "heat"], hvac_action: "idle", min_temp: 7, max_temp: 30, target_temp_step: 0.5 }, { area_id: "slaapkamer" }),
  e("cover.slaapkamer_rolluik", "closed", { friendly_name: "Slaapkamer rolluik", current_position: 0 }, { area_id: "slaapkamer" }),
  // Badkamer
  e("fan.badkamer", "off", { friendly_name: "Badkamer ventilator" }, { area_id: "badkamer" }),
  e("light.badkamer_spiegel", "off", { friendly_name: "Badkamer spiegel", ...DIM }, { area_id: "badkamer" }),
  // Kantoor
  e("light.bureau", "on", { friendly_name: "Bureaulamp", brightness: 255, color_temp_kelvin: 5000, ...CT }, { area_id: "kantoor" }),
  e("switch.monitor", "on", { friendly_name: "Monitor" }, { area_id: "kantoor" }),
  // Tuin en overig
  e("light.tuin", "unavailable", { friendly_name: "Tuinverlichting", ...ONOFF }, { area_id: "tuin" }),
  e("light.overloop", "off", { friendly_name: "Overloop", ...DIM }),
  // Deze twee horen NIET op het dashboard te verschijnen:
  e("switch.wasmachine_kinderslot", "off", { friendly_name: "Wasmachine kinderslot" }, { area_id: "badkamer", entity_category: "config" }),
  e("switch.oude_stekker", "off", { friendly_name: "Oude stekker" }, { area_id: "keuken", hidden: true }),
  // Sensoren
  e("sensor.temp_woonkamer", "21.4", { friendly_name: "Woonkamer", device_class: "temperature", unit_of_measurement: "°C" }, { area_id: "woonkamer" }),
  e("sensor.vocht_woonkamer", "48", { friendly_name: "Woonkamer", device_class: "humidity", unit_of_measurement: "%" }, { area_id: "woonkamer" }),
  e("sensor.temp_keuken", "20.1", { friendly_name: "Keuken", device_class: "temperature", unit_of_measurement: "°C" }, { area_id: "keuken" }),
  e("sensor.temp_slaapkamer", "18.9", { friendly_name: "Slaapkamer", device_class: "temperature", unit_of_measurement: "°C" }, { area_id: "slaapkamer" }),
  e("sensor.vocht_slaapkamer", "55", { friendly_name: "Slaapkamer", device_class: "humidity", unit_of_measurement: "%" }, { area_id: "slaapkamer" }),
  e("sensor.temp_badkamer", "22.6", { friendly_name: "Badkamer", device_class: "temperature", unit_of_measurement: "°C" }, { area_id: "badkamer" }),
  e("sensor.vocht_badkamer", "71", { friendly_name: "Badkamer", device_class: "humidity", unit_of_measurement: "%" }, { area_id: "badkamer" }),
  e("sensor.temp_kantoor", "20.8", { friendly_name: "Kantoor", device_class: "temperature", unit_of_measurement: "°C" }, { area_id: "kantoor" }),
  e("sensor.temp_buiten", "6.2", { friendly_name: "Buiten", device_class: "temperature", unit_of_measurement: "°C" }, { area_id: "tuin" }),
  e("sensor.vermogen", "412", { friendly_name: "Stroomverbruik", device_class: "power", unit_of_measurement: "W" }),
  e("sensor.energie_vandaag", "6.4", { friendly_name: "Energie vandaag", device_class: "energy", unit_of_measurement: "kWh" }),
  // Weer, personen, scènes
  e("weather.thuis", "partlycloudy", { friendly_name: "Thuis", temperature: 6.2, humidity: 82, wind_speed: 14, temperature_unit: "°C", wind_speed_unit: "km/h" }),
  e("person.sjoerd", "home", { friendly_name: "Sjoerd" }),
  e("person.lisa", "not_home", { friendly_name: "Lisa Jansen" }),
  e("person.noor", "home", { friendly_name: "Noor" }),
  e("scene.ochtend", "2026-12-01T07:00:00+00:00", { friendly_name: "Ochtend" }),
  e("scene.film", "2026-11-30T20:15:00+00:00", { friendly_name: "Film kijken" }),
  e("scene.diner", "2026-11-30T18:30:00+00:00", { friendly_name: "Diner" }),
  e("scene.slapen", "2026-11-30T23:10:00+00:00", { friendly_name: "Slapen" }),
  e("scene.focus", "2026-12-01T09:00:00+00:00", { friendly_name: "Focus" }, { area_id: "kantoor" }),
  e("scene.ontspannen", "2026-11-29T21:00:00+00:00", { friendly_name: "Ontspannen" }, { area_id: "badkamer" }),
];

export const areas = Object.fromEntries(
  ["woonkamer", "keuken", "slaapkamer", "badkamer", "kantoor", "tuin"].map((id) => [
    id,
    { area_id: id, name: id.charAt(0).toUpperCase() + id.slice(1) },
  ])
);
export const devices = { koffie: { id: "koffie", area_id: "keuken" } };
export const entities = Object.fromEntries(LIJST.map((x) => [x.entity_id, { entity_id: x.entity_id, ...x.reg }]));

// Wat de scènes in de testmodus doen.
export const SCENES = {
  "scene.ochtend": { "light.keuken_spots": { state: "on", brightness: 230 }, "switch.koffiezetapparaat": { state: "on" }, "cover.slaapkamer_rolluik": { state: "open", current_position: 100 } },
  "scene.film": { "light.woonkamer_plafond": { state: "on", brightness: 40, color_temp_kelvin: 2200 }, "light.eettafel": { state: "off" }, "cover.woonkamer_gordijnen": { state: "closed", current_position: 0 } },
  "scene.diner": { "light.eettafel": { state: "on", brightness: 180, color_temp_kelvin: 2400 }, "light.woonkamer_plafond": { state: "on", brightness: 90 } },
  "scene.slapen": Object.fromEntries(LIJST.filter((x) => x.entity_id.startsWith("light.")).map((x) => [x.entity_id, { state: "off" }])),
  "scene.focus": { "light.bureau": { state: "on", brightness: 255, color_temp_kelvin: 5000 }, "switch.monitor": { state: "on" } },
  "scene.ontspannen": { "light.badkamer_spiegel": { state: "on", brightness: 60 }, "fan.badkamer": { state: "off" } },
};

export const beginStates = Object.fromEntries(
  LIJST.map(({ reg, ...x }) => [
    x.entity_id,
    SCENES[x.entity_id] ? { ...x, attributes: { ...x.attributes, entity_id: Object.keys(SCENES[x.entity_id]) } } : x,
  ])
);
