import { Drop, Wind } from "@phosphor-icons/react";
import Widget from "../Widget/Widget.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { WEER_TEKST, getalNL, weer } from "../../hass/selectors.js";
import { weerIcoon } from "../../icons/index.js";

// Weertegel met blauwe gloed: groot icoon, temperatuur, omschrijving, luchtvochtigheid en wind.
// entity: weer-entiteit (standaard de ingestelde).
export default function WeatherTile({ entity, size = "s" }) {
  const { hass } = useHass();
  const w = entity ?? weer(hass);
  if (!w) return null;
  const Icon = weerIcoon(w.state);
  return (
    <Widget size={size} className="weather-tile">
      <Icon size={44} weight="fill" className="weather-tile-icon" />
      <span className="widget-big">{getalNL(w.attributes.temperature, 0)}°</span>
      <span className="widget-label">{WEER_TEKST[w.state]}</span>
      <span className="weather-tile-meta">
        <Drop size={14} weight="fill" /> {w.attributes.humidity}%
        <Wind size={14} weight="bold" /> {w.attributes.wind_speed} km/u
      </span>
    </Widget>
  );
}
