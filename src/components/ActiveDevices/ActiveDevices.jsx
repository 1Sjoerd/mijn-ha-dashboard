import { X } from "@phosphor-icons/react";
import { useHass } from "../../hass/HassContext.jsx";
import { domeinVan, entiteiten, isAan, naam } from "../../hass/selectors.js";
import { toggle } from "../../hass/actions.js";
import { DOMEIN_ICONEN } from "../../icons/index.js";

// Alles wat nu aan staat (lampen, schakelaars, ventilatoren) als pillen; tik om uit te zetten.
// Toont niets als alles uit is.
export default function ActiveDevices() {
  const { hass } = useHass();
  const aan = [...entiteiten(hass, "light"), ...entiteiten(hass, "switch"), ...entiteiten(hass, "fan")].filter(isAan);
  if (!aan.length) return null;
  return (
    <div className="active-devices">
      {aan.map((e) => {
        const Icon = DOMEIN_ICONEN[domeinVan(e.entity_id)];
        return (
          <button key={e.entity_id} className="active-devices-pill" onClick={() => toggle(hass, e)} aria-label={`${naam(e)} uitzetten`}>
            <Icon size={16} weight="fill" /> {naam(e)} <X size={14} weight="bold" className="active-devices-x" />
          </button>
        );
      })}
    </div>
  );
}
