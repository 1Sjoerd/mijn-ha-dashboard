import Widget from "../Widget/Widget.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { WEER_TEKST, getalNL, weer } from "../../hass/selectors.js";
import { weerIcoon } from "../../icons/index.js";

// Blauwe weerwidget zoals de Weer-app op het beginscherm.
export default function WeatherWidget({ entity, title = "Thuis" }) {
  const { hass } = useHass();
  const w = entity ?? weer(hass);
  if (!w) return null;
  const Icon = weerIcoon(w.state);
  return (
    <Widget size="s" className="weather-widget">
      <span className="widget-title">{title}</span>
      <span className="widget-big">{getalNL(w.attributes.temperature, 0)}°</span>
      <Icon size={26} weight="fill" className="weather-widget-icon" />
      <span className="widget-small">{WEER_TEKST[w.state]}</span>
      <span className="widget-small">Vocht {w.attributes.humidity}%</span>
    </Widget>
  );
}
