import Glass from "../Glass/Glass.jsx";
import Sparkline from "../controls/Sparkline/Sparkline.jsx";
import Ring from "../controls/Ring/Ring.jsx";
import { useHistory } from "../../hass/useHistory.js";
import { graden } from "../../hass/selectors.js";

// Regel per ruimte: temperatuur, grafiekje van de afgelopen 24 uur en de luchtvochtigheid als ring.
// ruimte: een item uit ruimtes(hass).
export default function RoomClimateRow({ ruimte }) {
  const punten = useHistory(ruimte.temperatuur?.entity_id);
  const vocht = ruimte.vochtigheid ? parseFloat(ruimte.vochtigheid.state) : null;
  return (
    <Glass className="room-climate">
      <div className="room-climate-text">
        <span className="room-climate-name">{ruimte.naam}</span>
        <span className="room-climate-temp">{graden(ruimte.temperatuur)}</span>
      </div>
      <div className="room-climate-chart"><Sparkline points={punten} tone="orange" height={44} /></div>
      {vocht != null ? (
        <Ring value={vocht / 100} size={44} stroke={5} tone="blue">
          <span className="room-climate-ring">{Math.round(vocht)}</span>
        </Ring>
      ) : (
        <span className="room-climate-leeg" />
      )}
    </Glass>
  );
}
