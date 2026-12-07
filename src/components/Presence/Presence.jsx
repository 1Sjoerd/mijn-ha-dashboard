import { useHass } from "../../hass/HassContext.jsx";
import { initialenVan, naam, personen } from "../../hass/selectors.js";

// Wie er thuis is: rondjes met initialen (gekleurd = thuis, grijs = weg) en een zin eronder.
export default function Presence({ metTekst = true }) {
  const { hass } = useHass();
  const mensen = personen(hass);
  const thuis = mensen.filter((p) => p.state === "home");
  return (
    <div className="presence">
      <div className="presence-avatars">
        {mensen.map((p) => (
          <span key={p.entity_id} className={`presence-avatar ${p.state === "home" ? "is-home" : ""}`} title={naam(p)}>
            {initialenVan(p)}
          </span>
        ))}
      </div>
      {metTekst && (
        <p className="presence-text">
          {thuis.length
            ? `${thuis.map((p) => naam(p).split(" ")[0]).join(" en ")} ${thuis.length === 1 ? "is" : "zijn"} thuis`
            : "Niemand thuis"}
        </p>
      )}
    </div>
  );
}
