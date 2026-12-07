import { Power } from "@phosphor-icons/react";
import Widget from "../Widget/Widget.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { entiteiten, isAan } from "../../hass/selectors.js";
import { zetUit } from "../../hass/actions.js";

// Tegel: hoeveel lampen er branden, met een knop om ze allemaal uit te zetten.
export default function LightsOnTile() {
  const { hass } = useHass();
  const aan = entiteiten(hass, "light").filter(isAan);
  return (
    <Widget size="s" className="lights-on-tile">
      <span className="widget-big">{aan.length}</span>
      <span className="widget-label">{aan.length === 1 ? "lamp brandt" : "lampen branden"}</span>
      {aan.length > 0 && (
        <button className="lights-on-tile-off" onClick={() => zetUit(hass, aan)} aria-label="Alle lampen uit">
          <Power size={20} weight="bold" />
        </button>
      )}
    </Widget>
  );
}
