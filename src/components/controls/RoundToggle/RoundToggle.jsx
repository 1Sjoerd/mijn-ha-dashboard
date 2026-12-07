import { useHass } from "../../../hass/HassContext.jsx";
import { DOMEIN_ICONEN } from "../../../icons/index.js";
import { domeinVan, isAan, isOnbereikbaar, naam } from "../../../hass/selectors.js";
import { toggle } from "../../../hass/actions.js";

// Ronde aan/uit-knop zoals in het Bedieningspaneel, met de naam eronder.
export default function RoundToggle({ entity, name, size = 64, showLabel = true, className = "" }) {
  const { hass } = useHass();
  // Een stekker die als lamp is ingesteld (config: als: "lamp") krijgt het lampicoon en de lampkleur.
  const domein = entity.als === "lamp" ? "light" : domeinVan(entity.entity_id);
  const Icon = DOMEIN_ICONEN[domein];
  const aan = isAan(entity);
  return (
    <div className={`round-toggle ${className}`} data-domain={domein}>
      <button
        type="button"
        className={`round-toggle-btn ${aan ? "is-on" : ""}`}
        style={{ width: size, height: size }}
        aria-pressed={aan}
        aria-label={name ?? naam(entity)}
        disabled={isOnbereikbaar(entity)}
        onClick={() => toggle(hass, entity)}
      >
        <Icon size={size * 0.42} weight={aan ? "fill" : "regular"} />
      </button>
      {showLabel && <span className="round-toggle-label">{name ?? naam(entity)}</span>}
    </div>
  );
}
