import { Pause, Play, SkipForward } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { naam } from "../../hass/selectors.js";
import { speelPauze, volgende } from "../../hass/actions.js";

// Compacte mediaspeler in één regel: hoes, titel, artiest, afspelen/pauzeren (en eventueel volgende).
export default function MiniPlayer({ entity, metVolgende = true, className = "" }) {
  const { hass } = useHass();
  const a = entity.attributes;
  return (
    <Glass className={`mini-player ${className}`}>
      <span className="mini-player-art" aria-hidden />
      <span className="mini-player-text">
        <span className="mini-player-title">{a.media_title ?? "Niets"}</span>
        <span className="mini-player-sub">{a.media_artist ?? naam(entity)}</span>
      </span>
      <button className="mini-player-btn" aria-label="Afspelen/pauzeren" onClick={() => speelPauze(hass, entity)}>
        {entity.state === "playing" ? <Pause size={22} weight="fill" /> : <Play size={22} weight="fill" />}
      </button>
      {metVolgende && (
        <button className="mini-player-btn" aria-label="Volgende" onClick={() => volgende(hass, entity)}>
          <SkipForward size={20} weight="fill" />
        </button>
      )}
    </Glass>
  );
}
