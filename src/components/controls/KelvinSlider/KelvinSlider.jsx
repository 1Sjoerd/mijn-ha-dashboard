import LevelSlider from "../LevelSlider/LevelSlider.jsx";
import { useHass } from "../../../hass/HassContext.jsx";
import { kelvin, kelvinBereik } from "../../../hass/selectors.js";
import { zetKleurtemp } from "../../../hass/actions.js";

// Regelaar voor warm ↔ koel wit van een lamp, met een spoor in de kleur van het licht.
// Alleen zinvol voor lampen die kleurtemperatuur ondersteunen (kanKleurtemp).
export default function KelvinSlider({ entity, className = "" }) {
  const { hass } = useHass();
  const [min, max] = kelvinBereik(entity);
  return (
    <LevelSlider
      className={`kelvin-slider ${className}`}
      mode="thumb"
      min={min}
      max={max}
      step={50}
      value={kelvin(entity)}
      label="Kleurtemperatuur"
      format={(k) => `${k} K`}
      onChange={(k) => zetKleurtemp(hass, entity, k)}
      live
    />
  );
}
