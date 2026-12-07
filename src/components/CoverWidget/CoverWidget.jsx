import Widget from "../Widget/Widget.jsx";
import LevelSlider from "../controls/LevelSlider/LevelSlider.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { naam, ruimteIdVan } from "../../hass/selectors.js";
import { zetPositie } from "../../hass/actions.js";

// Vierkante widget met (maximaal twee) staande schuiven voor gordijnen of rolluiken.
export default function CoverWidget({ entities }) {
  const { hass } = useHass();
  const areaNaam = (e) => hass.areas?.[ruimteIdVan(hass, e.entity_id)]?.name;
  return (
    <Widget size="s" className="cover-widget">
      {entities.slice(0, 2).map((g) => (
        <div key={g.entity_id} className="cover-widget-item">
          <LevelSlider
            orientation="vertical"
            className="cover-widget-slider"
            value={g.attributes.current_position ?? 0}
            label={naam(g)}
            marker={g.attributes._echtePositie}
            onChange={(p) => zetPositie(hass, g, p)}
            content={(v) => <span className="cover-widget-value">{Math.round(v)}</span>}
          />
          <span className="widget-small">{areaNaam(g) ?? naam(g)}</span>
        </div>
      ))}
    </Widget>
  );
}
