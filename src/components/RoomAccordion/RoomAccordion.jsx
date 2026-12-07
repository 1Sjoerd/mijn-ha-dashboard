import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import LightBar from "../LightBar/LightBar.jsx";
import CoverBar from "../CoverBar/CoverBar.jsx";
import RoundToggle from "../controls/RoundToggle/RoundToggle.jsx";
import { domeinVan, graden, korteNaam } from "../../hass/selectors.js";
import { ruimteIcoon } from "../../icons/index.js";

// Ruimtetegel die oplicht in zijn eigen kleur als er iets aan staat (feller naarmate er meer aan is).
// Tik erop om hem open te klappen: dan staan alle lampen, apparaten en gordijnen eronder.
// Zet ze in een <div className="room-accordions"> voor een raster waarin een open tegel de volle breedte pakt.
// kleur: naam van een kleur ("orange", "teal", …). open/onToggle: optioneel, om er één tegelijk open te hebben.
export default function RoomAccordion({ ruimte: r, kleur = "blue", open: openVan, onToggle }) {
  const [eigenOpen, setEigenOpen] = useState(false);
  const open = openVan ?? eigenOpen;
  const wissel = onToggle ?? (() => setEigenOpen(!eigenOpen));
  const Icon = ruimteIcoon(r);
  const items = r.apparaten;
  return (
    <Glass
      className={`room-accordion ${r.aan ? "has-on" : ""} ${open ? "is-open" : ""}`}
      style={{ "--kleur": `var(--${kleur})`, "--sterkte": `${Math.min(70, 20 + r.aan * 18)}%` }}
    >
      <button className="room-accordion-head" onClick={wissel} aria-expanded={open}>
        <span className="room-accordion-icon"><Icon size={26} weight="fill" /></span>
        <span className="room-accordion-text">
          <span className="room-accordion-name">{r.naam}</span>
          <span className="room-accordion-sub">
            {[r.aan ? `${r.aan} aan` : items.length ? "Alles uit" : null, graden(r.temperatuur)].filter(Boolean).join(" · ")}
          </span>
        </span>
        <CaretDown size={18} weight="bold" className="room-accordion-caret" />
      </button>
      {open && (
        <div className="room-accordion-body">
          <div className="room-accordion-toggles">
            {items.filter((e) => domeinVan(e.entity_id) !== "light").map((e) => (
              <RoundToggle key={e.entity_id} entity={e} name={korteNaam(e, r.naam)} size={52} />
            ))}
          </div>
          {items.filter((e) => domeinVan(e.entity_id) === "light").map((e) => (
            <LightBar key={e.entity_id} entity={e} name={korteNaam(e, r.naam)} height={54} />
          ))}
          {r.gordijnen.map((g) => (
            <CoverBar key={g.entity_id} entity={g} name={korteNaam(g, r.naam)} height={54} />
          ))}
        </div>
      )}
    </Glass>
  );
}
