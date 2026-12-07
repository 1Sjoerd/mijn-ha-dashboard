import { Flame, Leaf, Sun } from "@phosphor-icons/react";
import Chip from "../Chip/Chip.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { zetDoeltemp } from "../../hass/actions.js";

export const STANDAARD_VOORKEUZES = [
  { naam: "Eco", temp: 17, icon: Leaf, tone: "green" },
  { naam: "Comfort", temp: 20.5, icon: Sun, tone: "orange" },
  { naam: "Warm", temp: 22, icon: Flame, tone: "red" },
];

// Snelknoppen voor een vaste doeltemperatuur (Eco, Comfort, Warm). Eigen lijst via presets.
export default function ThermostatPresets({ entity, presets = STANDAARD_VOORKEUZES }) {
  const { hass } = useHass();
  return (
    <div className="thermostat-presets">
      {presets.map((p) => (
        <Chip key={p.naam} icon={p.icon} tone={p.tone} onClick={() => zetDoeltemp(hass, entity, p.temp)}>
          {p.naam} {String(p.temp).replace(".", ",")}°
        </Chip>
      ))}
    </div>
  );
}
