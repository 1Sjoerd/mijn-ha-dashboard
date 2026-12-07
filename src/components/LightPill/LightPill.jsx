import { Lightbulb } from "@phosphor-icons/react";
import LevelSlider from "../controls/LevelSlider/LevelSlider.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { helderheid, naam } from "../../hass/selectors.js";
import { zetHelderheid } from "../../hass/actions.js";

// Staande dimmer voor één lamp, zoals de helderheidsregelaar in het Bedieningspaneel van iOS.
// Geef hem een hoogte via de omringende layout (bijv. ControlGrid size="1x2") of via height.
export default function LightPill({ entity, name, height, className = "" }) {
  const { hass } = useHass();
  return (
    <LevelSlider
      orientation="vertical"
      className={`light-pill ${className}`}
      style={height ? { height } : undefined}
      value={helderheid(entity)}
      onChange={(p) => zetHelderheid(hass, entity, p)}
      live
      label={`Helderheid ${naam(entity)}`}
      content={(v) => (
        <div className="light-pill-content">
          <span className="light-pill-name">{name ?? naam(entity)}</span>
          <Lightbulb size={26} weight={v > 0 ? "fill" : "regular"} />
          <span className="light-pill-value">{Math.round(v)}%</span>
        </div>
      )}
    />
  );
}
