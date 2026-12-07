import { useState } from "react";
import { Flame, Power, Sun, Thermometer } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import ThermostatDial from "../controls/ThermostatDial/ThermostatDial.jsx";
import Segmented from "../controls/Segmented/Segmented.jsx";
import ThermostatPresets from "../ThermostatPresets/ThermostatPresets.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { ACTIE_TEKST, HVAC_TEKST, entiteiten, ruimteIdVan } from "../../hass/selectors.js";
import { zetDoeltemp, zetModus } from "../../hass/actions.js";

const MODUS_ICONEN = { off: Power, heat: Flame, auto: Sun, heat_cool: Sun, cool: Thermometer };

// Groot thermostaatpaneel: keuze tussen thermostaten (als er meer zijn), draaiknop, modus en voorkeuzes.
// entity: welke thermostaat eerst getoond wordt (anders de eerste die er is).
export default function ThermostatPanel({ entity, presets, className = "" }) {
  const { hass } = useHass();
  const thermostaten = entiteiten(hass, "climate");
  const [gekozen, setGekozen] = useState(entity?.entity_id);
  const t = hass.states[gekozen] ?? thermostaten[0];
  if (!t) return null;

  const a = t.attributes;
  const tone = t.state === "off" ? "gray" : t.state === "cool" ? "blue" : "orange";
  const naamVan = (e) => hass.areas?.[ruimteIdVan(hass, e.entity_id)]?.name ?? e.attributes.friendly_name;

  return (
    <Glass className={`thermostat-panel ${className}`}>
      {thermostaten.length > 1 && (
        <Segmented
          label="Thermostaat"
          value={t.entity_id}
          onChange={setGekozen}
          options={thermostaten.map((e) => ({ value: e.entity_id, label: naamVan(e) }))}
        />
      )}
      <ThermostatDial
        value={a.temperature}
        current={a.current_temperature}
        min={a.min_temp}
        max={a.max_temp}
        step={a.target_temp_step ?? 0.5}
        tone={tone}
        size={250}
        sublabel={ACTIE_TEKST[a.hvac_action] ?? HVAC_TEKST[t.state]}
        disabled={t.state === "off"}
        onChange={(v) => zetDoeltemp(hass, t, v)}
      />
      <Segmented
        label="Modus"
        value={t.state}
        onChange={(m) => zetModus(hass, t, m)}
        options={(a.hvac_modes ?? []).map((m) => ({ value: m, label: HVAC_TEKST[m] ?? m, icon: MODUS_ICONEN[m] }))}
      />
      <ThermostatPresets entity={t} presets={presets} />
    </Glass>
  );
}
