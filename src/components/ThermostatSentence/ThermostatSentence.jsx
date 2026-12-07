import { Minus, Plus } from "@phosphor-icons/react";
import { useHass } from "../../hass/HassContext.jsx";
import { useLiveValue } from "../../hass/useLiveValue.js";
import { getalNL } from "../../hass/selectors.js";
import { zetDoeltemp } from "../../hass/actions.js";

// Thermostaat als zin: "Verwarmen naar − 20,5° +".
export default function ThermostatSentence({ entity }) {
  const { hass } = useHass();
  const a = entity.attributes;
  const { shown, commit } = useLiveValue(a.temperature);
  const stap = (d) => {
    const v = Math.min(a.max_temp, Math.max(a.min_temp, shown + d));
    commit(v);
    zetDoeltemp(hass, entity, v);
  };
  return (
    <p className="thermostat-sentence">
      {entity.state === "off" ? "Verwarming staat uit." : (
        <>
          Verwarmen naar
          <button aria-label="Lager" onClick={() => stap(-(a.target_temp_step ?? 0.5))}><Minus size={16} weight="bold" /></button>
          <strong>{getalNL(shown)}°</strong>
          <button aria-label="Hoger" onClick={() => stap(a.target_temp_step ?? 0.5)}><Plus size={16} weight="bold" /></button>
        </>
      )}
    </p>
  );
}
