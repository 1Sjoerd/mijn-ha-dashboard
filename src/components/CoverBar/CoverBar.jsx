import LevelSlider from "../controls/LevelSlider/LevelSlider.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { naam } from "../../hass/selectors.js";
import { zetPositie } from "../../hass/actions.js";

// Brede balk voor gordijnen of rolluiken: slepen = hoe ver open.
// icon: optioneel icoon links (Phosphor-component).
export default function CoverBar({ entity, name, icon: Icon, height = 64, className = "" }) {
  const { hass } = useHass();
  return (
    <LevelSlider
      className={`cover-bar ${className}`}
      style={{ height }}
      value={entity.attributes.current_position ?? 0}
      label={naam(entity)}
      marker={entity.attributes._echtePositie}
      onChange={(p) => zetPositie(hass, entity, p)}
      content={(v) => (
        <div className="cover-bar-content">
          {Icon && <Icon size={22} weight="bold" />}
          <span className="cover-bar-name">{name ?? naam(entity)}</span>
          <span className="cover-bar-value">{Math.round(v)}% open</span>
        </div>
      )}
    />
  );
}
