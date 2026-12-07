import Glass from "../Glass/Glass.jsx";
import LightBar from "../LightBar/LightBar.jsx";
import KelvinSlider from "../controls/KelvinSlider/KelvinSlider.jsx";
import { isAan, kanDimmen, kanKleurtemp, kelvin, kelvinKleur } from "../../hass/selectors.js";

// Kaart voor één lamp: een dimbalk, en als de lamp aan is ook warm ↔ koel wit.
// De kaart gloeit in de kleur van het licht.
export default function LightCard({ entity, name, sub }) {
  const aan = isAan(entity);
  const licht = kanKleurtemp(entity) ? kelvinKleur(kelvin(entity)) : "var(--yellow)";
  return (
    <Glass className={`light-card ${aan ? "is-on" : ""}`} style={{ "--licht": licht }}>
      <LightBar entity={entity} name={name} sub={sub} height={72} />
      {aan && kanKleurtemp(entity) && kanDimmen(entity) && <KelvinSlider entity={entity} className="light-card-kelvin" />}
    </Glass>
  );
}
