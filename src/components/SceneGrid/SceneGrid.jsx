import Widget from "../Widget/Widget.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { naam, scenes as alleScenes } from "../../hass/selectors.js";
import { activeerScene } from "../../hass/actions.js";
import { sceneIcoon } from "../../icons/index.js";

// Vier scènes in een vierkante tegel (2×2 knoppen). scenes: lijst scène-entiteiten (standaard de eerste vier).
export default function SceneGrid({ scenes, size = "s" }) {
  const { hass } = useHass();
  const lijst = (scenes ?? alleScenes(hass)).slice(0, 4);
  return (
    <Widget size={size} className="scene-grid">
      {lijst.map((s) => {
        const Icon = sceneIcoon(naam(s));
        return (
          <button key={s.entity_id} className="scene-grid-btn" onClick={() => activeerScene(hass, s)}>
            <Icon size={22} weight="fill" />
            <span>{naam(s)}</span>
          </button>
        );
      })}
    </Widget>
  );
}
