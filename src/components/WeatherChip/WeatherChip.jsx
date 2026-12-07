import Chip from "../Chip/Chip.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { WEER_TEKST, getalNL, weer } from "../../hass/selectors.js";
import { weerIcoon } from "../../icons/index.js";

// Glazen pil met het weer: icoon + temperatuur (+ omschrijving).
export default function WeatherChip({ metTekst = false }) {
  const { hass } = useHass();
  const w = weer(hass);
  if (!w) return null;
  const Icon = weerIcoon(w.state);
  return (
    <Chip icon={Icon} tone="orange">
      {getalNL(w.attributes.temperature, 0)}°{metTekst && ` · ${WEER_TEKST[w.state] ?? w.state}`}
    </Chip>
  );
}
