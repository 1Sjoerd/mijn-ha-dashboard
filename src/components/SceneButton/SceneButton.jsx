import { useEffect, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { useHass } from "../../hass/HassContext.jsx";
import { naam } from "../../hass/selectors.js";
import { activeerScene } from "../../hass/actions.js";
import { sceneIcoon } from "../../icons/index.js";

// Ronde knop die een scène aanzet. Na het tikken verschijnt even een vinkje.
// size: "normal" (groot, zoals de Scènes-variant) of "compact" (kleiner, bijv. onder een ruimte).
// tint: kleur van het icoonrondje ("indigo", "orange"…).
export default function SceneButton({ scene, size = "normal", tint = "indigo" }) {
  const { hass } = useHass();
  const [bevestigd, setBevestigd] = useState(false);
  const Icon = bevestigd ? Check : sceneIcoon(naam(scene));

  useEffect(() => {
    if (!bevestigd) return;
    const t = setTimeout(() => setBevestigd(false), 1500);
    return () => clearTimeout(t);
  }, [bevestigd]);

  return (
    <button
      type="button"
      className={`scene-btn scene-btn-${size} ${bevestigd ? "is-done" : ""}`}
      style={{ "--tint": `var(--${tint})` }}
      onClick={() => {
        activeerScene(hass, scene);
        setBevestigd(true);
      }}
    >
      <span className="scene-btn-icon">
        <Icon size={size === "compact" ? 18 : 24} weight={bevestigd ? "bold" : "fill"} />
      </span>
      <span className="scene-btn-name">{naam(scene)}</span>
    </button>
  );
}
