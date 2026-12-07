import Widget from "../Widget/Widget.jsx";
import RoundToggle from "../controls/RoundToggle/RoundToggle.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { korteNaam, ruimteIdVan } from "../../hass/selectors.js";

// Brede widget met (maximaal vier) ronde aan/uit-knoppen naast elkaar.
export default function QuickToggles({ entities }) {
  const { hass } = useHass();
  const areaNaam = (e) => hass.areas?.[ruimteIdVan(hass, e.entity_id)]?.name;
  return (
    <Widget size="m" className="quick-toggles">
      {entities.slice(0, 4).map((e) => (
        <RoundToggle key={e.entity_id} entity={e} name={korteNaam(e, areaNaam(e))} size={56} />
      ))}
    </Widget>
  );
}
