import Glass from "../Glass/Glass.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { DOMEIN_ICONEN } from "../../icons/index.js";
import { domeinVan, isAan, isOnbereikbaar, naam, statusTekst, toggle } from "../../hass/selectors.js";

// Tegel voor één apparaat (lamp, schakelaar, ventilator), in de stijl van de Woning-app.
// Tik = aan/uit. name: optionele kortere naam (bijv. zonder ruimtenaam ervoor).
export default function EntityTile({ entity, name }) {
  const { hass } = useHass();
  const domein = domeinVan(entity.entity_id);
  const Icon = DOMEIN_ICONEN[domein];
  const aan = isAan(entity);

  return (
    <Glass
      as="button"
      className={`tile ${aan ? "is-on" : ""}`}
      data-domain={domein}
      disabled={isOnbereikbaar(entity)}
      aria-pressed={aan}
      onClick={() => toggle(hass, entity)}
    >
      <span className="tile-icon">
        <Icon size={22} weight={aan ? "fill" : "regular"} />
      </span>
      <span className="tile-text">
        <span className="tile-name">{name ?? naam(entity)}</span>
        <span className="tile-state">{statusTekst(entity)}</span>
      </span>
    </Glass>
  );
}
