import { useHass } from "../../hass/HassContext.jsx";
import { useNu, datumTekst, tijdTekst } from "../../hass/useNu.js";
import { WEER_TEKST, getalNL, weer } from "../../hass/selectors.js";
import { weerIcoon } from "../../icons/index.js";

// Grote klok zoals het toegangsscherm van iOS, met datum erboven en het weer eronder.
export default function BigClock() {
  const { hass } = useHass();
  const nu = useNu(10_000);
  const w = weer(hass);
  const Icon = w && weerIcoon(w.state);
  return (
    <header className="big-clock">
      <span className="big-clock-date">{datumTekst(nu)}</span>
      <span className="big-clock-time">{tijdTekst(nu)}</span>
      {w && (
        <span className="big-clock-weather">
          <Icon size={18} weight="fill" /> {getalNL(w.attributes.temperature, 0)}° {WEER_TEKST[w.state]?.toLowerCase()}
        </span>
      )}
    </header>
  );
}
