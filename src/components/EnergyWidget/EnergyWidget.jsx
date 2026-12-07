import { Lightning } from "@phosphor-icons/react";
import Widget from "../Widget/Widget.jsx";
import Ring from "../controls/Ring/Ring.jsx";
import { getalNL } from "../../hass/selectors.js";

// Stroomverbruik nu, als ring (vol = max watt). Optioneel het verbruik van vandaag eronder.
// entity: vermogenssensor (W). vandaag: energiesensor (kWh). max: watt bij een volle ring.
export default function EnergyWidget({ entity, vandaag, max = 3000, title }) {
  const watt = parseFloat(entity.state);
  return (
    <Widget size="s" className="energy-widget">
      {title && <span className="widget-title">{title}</span>}
      <Ring value={watt / max} size={84} stroke={9} tone="green">
        <Lightning size={26} weight="fill" color="var(--green)" />
      </Ring>
      <span className="energy-widget-watt">{Math.round(watt)} W</span>
      <span className="widget-label">{vandaag ? `${getalNL(parseFloat(vandaag.state))} kWh vandaag` : "nu"}</span>
    </Widget>
  );
}
