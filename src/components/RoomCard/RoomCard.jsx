import { CaretRight } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import { ruimteIcoon } from "../../icons/index.js";
import { graden } from "../../hass/selectors.js";

// Kaart voor een ruimte: icoon, naam, hoeveel er aan staat en de temperatuur.
export default function RoomCard({ ruimte, onClick }) {
  const Icon = ruimteIcoon(ruimte);
  const details = [
    ruimte.apparaten.length ? (ruimte.aan ? `${ruimte.aan} aan` : "Alles uit") : null,
    graden(ruimte.temperatuur),
  ].filter(Boolean);

  return (
    <Glass as="button" className={`room-card ${ruimte.aan ? "has-on" : ""}`} onClick={onClick}>
      <span className="room-card-top">
        <span className="room-card-icon"><Icon size={24} weight="fill" /></span>
        <CaretRight size={16} weight="bold" className="room-card-chevron" />
      </span>
      <span className="room-card-name">{ruimte.naam}</span>
      <span className="room-card-details">{details.join(" · ")}</span>
    </Glass>
  );
}
