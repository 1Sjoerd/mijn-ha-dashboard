import { Pause, Play, SkipBack, SkipForward } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { naam } from "../../hass/selectors.js";
import { speelPauze, volgende, vorige } from "../../hass/actions.js";

// Mediaspeler als widget (zoals het iOS-beginscherm): grote hoes, titel, artiest en vorige/afspelen/volgende.
export default function MediaWidget({ entity, className = "" }) {
  const { hass } = useHass();
  const a = entity.attributes;
  return (
    <Glass className={`media-widget ${className}`}>
      <span className="media-widget-art" aria-hidden />
      <div className="media-widget-body">
        <span className="media-widget-source">{naam(entity)}</span>
        <span className="media-widget-title">{a.media_title ?? "Niets"}</span>
        <span className="media-widget-artist">{a.media_artist}</span>
        <div className="media-widget-ctrl">
          <button aria-label="Vorige" onClick={() => vorige(hass, entity)}><SkipBack size={20} weight="fill" /></button>
          <button aria-label="Afspelen/pauzeren" onClick={() => speelPauze(hass, entity)}>
            {entity.state === "playing" ? <Pause size={26} weight="fill" /> : <Play size={26} weight="fill" />}
          </button>
          <button aria-label="Volgende" onClick={() => volgende(hass, entity)}><SkipForward size={20} weight="fill" /></button>
        </div>
      </div>
    </Glass>
  );
}
