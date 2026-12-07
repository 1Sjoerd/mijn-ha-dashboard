import Glass from "../Glass/Glass.jsx";
import Stepper from "../controls/Stepper/Stepper.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { ACTIE_TEKST, HVAC_TEKST, getalNL, naam } from "../../hass/selectors.js";
import { zetDoeltemp } from "../../hass/actions.js";

// Vierkante thermostaattegel: naam, grote huidige temperatuur, wat hij doet en een −/+ voor de doeltemperatuur.
export default function ThermostatTile({ entity, name, className = "" }) {
  const { hass } = useHass();
  const a = entity.attributes;
  return (
    <Glass className={`thermostat-tile ${className}`}>
      <span className="thermostat-tile-label">{name ?? naam(entity)}</span>
      <span className="thermostat-tile-now">{getalNL(a.current_temperature)}°</span>
      <span className="thermostat-tile-sub">{ACTIE_TEKST[a.hvac_action] ?? HVAC_TEKST[entity.state]}</span>
      <Stepper
        compact
        value={a.temperature}
        min={a.min_temp}
        max={a.max_temp}
        step={a.target_temp_step ?? 0.5}
        format={(v) => `${getalNL(v)}°`}
        onChange={(t) => zetDoeltemp(hass, entity, t)}
      />
    </Glass>
  );
}
