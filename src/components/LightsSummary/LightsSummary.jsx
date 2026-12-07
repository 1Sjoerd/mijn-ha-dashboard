import { Power } from "@phosphor-icons/react";
import { useHass } from "../../hass/HassContext.jsx";
import { entiteiten, helderheid, isAan, kanKleurtemp, kelvin, kelvinKleur } from "../../hass/selectors.js";
import { zetUit } from "../../hass/actions.js";

// Kop over licht: groot aantal lampen dat aan is, gemiddelde helderheid, gloed in de kleur van het licht
// en een knop "Alles uit". Geschikt als hero van een pagina.
export default function LightsSummary() {
  const { hass } = useHass();
  const aan = entiteiten(hass, "light").filter(isAan);
  const gemiddeld = aan.length ? Math.round(aan.reduce((s, l) => s + helderheid(l), 0) / aan.length) : 0;
  const gloed = aan.length ? kelvinKleur(aan.filter(kanKleurtemp).map(kelvin)[0] ?? 2700) : "transparent";
  return (
    <header className="lights-summary" style={{ "--gloed": gloed }}>
      <div className="lights-summary-big">
        <span className="lights-summary-count">{aan.length}</span>
        <span className="lights-summary-label">
          {aan.length === 1 ? "lamp" : "lampen"} aan
          <small>{aan.length ? `gemiddeld ${gemiddeld}% helder` : "alles is donker"}</small>
        </span>
      </div>
      {aan.length > 0 && (
        <button className="lights-summary-off" onClick={() => zetUit(hass, aan)}>
          <Power size={18} weight="bold" /> Alles uit
        </button>
      )}
    </header>
  );
}
