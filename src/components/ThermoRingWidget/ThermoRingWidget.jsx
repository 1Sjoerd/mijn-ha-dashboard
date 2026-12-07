import { Minus, Plus } from "@phosphor-icons/react";
import Widget from "../Widget/Widget.jsx";
import Ring from "../controls/Ring/Ring.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { useLiveValue } from "../../hass/useLiveValue.js";
import { ACTIE_TEKST, getalNL, naam } from "../../hass/selectors.js";
import { zetDoeltemp } from "../../hass/actions.js";

// Kleine vierkante widget: doeltemperatuur in een ring, met − en + eronder.
export default function ThermoRingWidget({ entity, name, className = "" }) {
  const { hass } = useHass();
  const a = entity.attributes;
  const { shown, commit } = useLiveValue(a.temperature);
  const stap = (d) => {
    const v = Math.min(a.max_temp, Math.max(a.min_temp, shown + d));
    commit(v);
    zetDoeltemp(hass, entity, v);
  };
  return (
    <Widget size="s" className={`thermo-ring-widget ${className}`}>
      <span className="widget-title">{name ?? naam(entity)}</span>
      <Ring value={(shown - a.min_temp) / (a.max_temp - a.min_temp)} size={86} stroke={8} tone="orange">
        <span className="thermo-ring-widget-value">{getalNL(shown)}°</span>
      </Ring>
      <div className="thermo-ring-widget-steps">
        <button aria-label="Lager" onClick={() => stap(-(a.target_temp_step ?? 0.5))}><Minus size={14} weight="bold" /></button>
        <span>{ACTIE_TEKST[a.hvac_action] ?? ""}</span>
        <button aria-label="Hoger" onClick={() => stap(a.target_temp_step ?? 0.5)}><Plus size={14} weight="bold" /></button>
      </div>
    </Widget>
  );
}
