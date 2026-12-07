import ThermostatSentence from "../ThermostatSentence/ThermostatSentence.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { getalNL, isAan, isOnbereikbaar, korteNaam } from "../../hass/selectors.js";
import { toggle } from "../../hass/actions.js";

// Ruimte als tekst: grote naam en temperatuur, daaronder de apparaten als woorden.
// Tik op een woord om het aan of uit te zetten; woorden die aan staan lichten op.
// ruimte: een item uit ruimtes(hass).
export default function RoomWords({ ruimte: r }) {
  const { hass } = useHass();
  return (
    <section className={`room-words ${r.aan ? "has-on" : ""}`}>
      <div className="room-words-head">
        <h2>{r.naam}</h2>
        {r.temperatuur && <span className="room-words-temp">{getalNL(parseFloat(r.temperatuur.state))}°</span>}
      </div>
      {r.apparaten.length > 0 && (
        <p className="room-words-list">
          {r.apparaten.map((e, i) => (
            <span key={e.entity_id}>
              <button
                className={`room-words-word ${isAan(e) ? "is-on" : ""}`}
                aria-pressed={isAan(e)}
                disabled={isOnbereikbaar(e)}
                onClick={() => toggle(hass, e)}
              >
                {korteNaam(e, r.naam)}
              </button>
              {i < r.apparaten.length - 1 && <span className="room-words-sep"> · </span>}
            </span>
          ))}
        </p>
      )}
      {r.klimaat && <ThermostatSentence entity={r.klimaat} />}
    </section>
  );
}
