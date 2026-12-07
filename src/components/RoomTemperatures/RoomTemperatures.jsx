import { Drop } from "@phosphor-icons/react";
import Widget from "../Widget/Widget.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { buitenSensor, entiteiten, getalNL, isAan, procent, ruimtes } from "../../hass/selectors.js";

// Grote widget: per kamer de temperatuur als balkje (blauw = koud, oranje = warm) en de luchtvochtigheid.
export default function RoomTemperatures({ title = "Kamers" }) {
  const { hass } = useHass();
  const buiten = buitenSensor(hass)?.entity_id;
  const kamers = ruimtes(hass).filter((r) => r.temperatuur && r.temperatuur.entity_id !== buiten);
  return (
    <Widget size="l" className="room-temps">
      <span className="widget-title">{title}</span>
      {kamers.map((r) => {
        const temp = parseFloat(r.temperatuur.state);
        return (
          <div key={r.id} className="room-temps-row">
            <span className="room-temps-name">{r.naam}</span>
            <span className="room-temps-bar"><span style={{ width: `${Math.min(100, Math.max(5, ((temp - 15) / 10) * 100))}%` }} /></span>
            <span className="room-temps-temp">{getalNL(temp)}°</span>
            <span className="room-temps-hum">{r.vochtigheid ? <><Drop size={11} weight="fill" />{procent(r.vochtigheid)}</> : ""}</span>
          </div>
        );
      })}
      <span className="widget-small room-temps-foot">{entiteiten(hass, "light").filter(isAan).length} lampen aan</span>
    </Widget>
  );
}
