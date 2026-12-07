import { Lightbulb, Power, Thermometer } from "@phosphor-icons/react";
import Chip from "../Chip/Chip.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { buitenSensor, entiteiten, graden, isAan } from "../../hass/selectors.js";
import { zetUit } from "../../hass/actions.js";

// Rij glazen pillen met de stand van zaken: hoeveel lampen aan, "Lampen uit"-knop en de buitentemperatuur.
export default function StatusChips() {
  const { hass } = useHass();
  const lampenAan = entiteiten(hass, "light").filter(isAan);
  const buiten = buitenSensor(hass);
  return (
    <div className="chip-row">
      <Chip icon={Lightbulb} tone={lampenAan.length ? "yellow" : undefined}>
        {lampenAan.length ? `${lampenAan.length} ${lampenAan.length === 1 ? "lamp" : "lampen"} aan` : "Alle lampen uit"}
      </Chip>
      {lampenAan.length > 0 && (
        <Chip icon={Power} tone="red" onClick={() => zetUit(hass, lampenAan)}>
          Lampen uit
        </Chip>
      )}
      {buiten && (
        <Chip icon={Thermometer} tone="orange">
          Buiten {graden(buiten)}
        </Chip>
      )}
    </div>
  );
}
