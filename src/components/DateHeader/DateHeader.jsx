import { useNu, datumTekst } from "../../hass/useNu.js";

// Kop zoals in de Nieuws- en Fitness-app: datum klein en gekleurd, titel groot eronder.
export default function DateHeader({ title = "Vandaag", tone = "red" }) {
  const nu = useNu();
  return (
    <header className="date-header">
      <span className="date-header-kicker" style={{ color: `var(--${tone})` }}>{datumTekst(nu)}</span>
      <h1>{title}</h1>
    </header>
  );
}
