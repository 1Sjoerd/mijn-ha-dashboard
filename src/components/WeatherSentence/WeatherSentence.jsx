import { useHass } from "../../hass/HassContext.jsx";
import { useNu, groetVoor } from "../../hass/useNu.js";
import { WEER_TEKST, buitenSensor, getalNL, ruimtes, weer } from "../../hass/selectors.js";

// Kop in zinnen: "Goedemiddag. Het is 6° en half bewolkt. Binnen is het 21,4°."
// binnen: temperatuursensor voor "binnen" (standaard die van de eerste ruimte met een thermostaat).
export default function WeatherSentence({ binnen }) {
  const { hass } = useHass();
  const nu = useNu();
  const w = weer(hass);
  const buiten = buitenSensor(hass)?.entity_id;
  const sensor = binnen ?? ruimtes(hass).find((r) => r.klimaat && r.temperatuur?.entity_id !== buiten)?.temperatuur;
  return (
    <header className="weather-sentence">
      <p className="weather-sentence-greet">{groetVoor(nu)}.</p>
      <h1>
        {w ? <>Het is <em>{getalNL(w.attributes.temperature, 0)}°</em> en {WEER_TEKST[w.state]?.toLowerCase()}. </> : null}
        {sensor && <>Binnen is het <em>{getalNL(parseFloat(sensor.state))}°</em>.</>}
      </h1>
    </header>
  );
}
