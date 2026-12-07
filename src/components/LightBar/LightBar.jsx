import { Lightbulb } from "@phosphor-icons/react";
import LevelSlider from "../controls/LevelSlider/LevelSlider.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { helderheid, isAan, isOnbereikbaar, kanDimmen, kanKleurtemp, kelvin, kelvinKleur, naam } from "../../hass/selectors.js";
import { toggle, zetHelderheid } from "../../hass/actions.js";

// Brede balk voor een lamp: de hele balk is de helderheidsregelaar (slepen = dimmen).
// De vulling heeft de kleur van het licht. Niet-dimbare lampen: tikken = aan/uit.
export default function LightBar({ entity, name, sub, height = 64, className = "" }) {
  const { hass } = useHass();
  const kleur = kanKleurtemp(entity) ? kelvinKleur(kelvin(entity)) : "var(--yellow)";
  const inhoud = (v) => (
    <div className="lightbar-content">
      <Lightbulb size={24} weight={v > 0 ? "fill" : "regular"} />
      <span className="lightbar-text">
        <span className="lightbar-name">{name ?? naam(entity)}</span>
        {sub && <span className="lightbar-sub">{sub}</span>}
      </span>
      <span className="lightbar-value">
        {isOnbereikbaar(entity) ? "Niet bereikbaar" : v > 0 ? (kanDimmen(entity) ? `${Math.round(v)}%` : "Aan") : "Uit"}
      </span>
    </div>
  );

  if (!kanDimmen(entity)) {
    const aan = isAan(entity);
    return (
      <button
        type="button"
        className={`level lightbar lightbar-toggle ${className}`}
        style={{ height, "--pct": aan ? 1 : 0, "--fill": kleur }}
        aria-pressed={aan}
        disabled={isOnbereikbaar(entity)}
        onClick={() => toggle(hass, entity)}
      >
        <div className="level-fill" />
        <div className="level-layer">{inhoud(aan ? 100 : 0)}</div>
        <div className="level-layer level-layer-on" aria-hidden>{inhoud(aan ? 100 : 0)}</div>
      </button>
    );
  }

  return (
    <LevelSlider
      className={`lightbar ${className}`}
      style={{ height, "--fill": kleur }}
      value={helderheid(entity)}
      onChange={(p) => zetHelderheid(hass, entity, p)}
      live
      label={`Helderheid ${naam(entity)}`}
      disabled={isOnbereikbaar(entity)}
      content={inhoud}
    />
  );
}
