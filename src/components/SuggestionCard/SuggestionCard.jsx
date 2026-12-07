import { Sparkle } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { useNu, groetVoor } from "../../hass/useNu.js";
import { WEER_TEKST, entiteiten, getalNL, isAan, naam, ruimteIdVan, scenes, voornaam, weer } from "../../hass/selectors.js";
import { activeerScene, zetUit } from "../../hass/actions.js";
import { sceneIcoon } from "../../icons/index.js";

// Kiest een passende scène voor het moment van de dag (op naam: ochtend, diner, film, slapen).
export function suggestieVoor(uur, lijst) {
  const zoek = (re) => lijst.find((s) => re.test(naam(s)));
  if (uur >= 5 && uur < 10) return zoek(/ochtend/i);
  if (uur >= 17 && uur < 20) return zoek(/diner|eten/i);
  if (uur >= 20 && uur < 23) return zoek(/film|tv/i);
  if (uur >= 23 || uur < 5) return zoek(/slaap|nacht/i);
  return null;
}

// Kaart "Voor jou", zoals Siri-suggesties: groet, wat er aan staat, het weer,
// en één knop met een passende scène (of "Alles uitzetten").
export default function SuggestionCard() {
  const { hass } = useHass();
  const nu = useNu();
  const voorstel = suggestieVoor(nu.getHours(), scenes(hass));
  const aan = [...entiteiten(hass, "light"), ...entiteiten(hass, "switch"), ...entiteiten(hass, "fan")].filter(isAan);
  const kamersAan = new Set(aan.map((e) => ruimteIdVan(hass, e.entity_id))).size;
  const w = weer(hass);
  const Voorstel = voorstel && sceneIcoon(naam(voorstel));
  const wie = voornaam(hass);

  return (
    <Glass className="suggestion-card">
      <span className="suggestion-card-kicker"><Sparkle size={14} weight="fill" /> Voor jou</span>
      <h1>{groetVoor(nu)}{wie && `, ${wie}`}</h1>
      <p>
        {aan.length
          ? `Er ${aan.length === 1 ? "staat 1 apparaat" : `staan ${aan.length} apparaten`} aan in ${kamersAan} ${kamersAan === 1 ? "ruimte" : "ruimtes"}.`
          : "Alles staat uit."}{" "}
        {w && `Buiten is het ${getalNL(w.attributes.temperature, 0)}° en ${WEER_TEKST[w.state]?.toLowerCase()}.`}
      </p>
      {voorstel ? (
        <button className="suggestion-card-cta" onClick={() => activeerScene(hass, voorstel)}>
          <Voorstel size={18} weight="fill" /> Zet “{naam(voorstel)}” aan
        </button>
      ) : aan.length > 0 && (
        <button className="suggestion-card-cta" onClick={() => zetUit(hass, aan)}>Alles uitzetten</button>
      )}
    </Glass>
  );
}
