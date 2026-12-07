import { useState } from "react";
import Switch from "../controls/Switch/Switch.jsx";
import Stepper from "../controls/Stepper/Stepper.jsx";
import LevelSlider from "../controls/LevelSlider/LevelSlider.jsx";
import KelvinSlider from "../controls/KelvinSlider/KelvinSlider.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { DOMEIN_ICONEN } from "../../icons/index.js";
import { domeinVan, getalNL, helderheid, isAan, isOnbereikbaar, kanDimmen, kanKleurtemp, naam, statusTekst } from "../../hass/selectors.js";
import { toggle, zetDoeltemp, zetHelderheid, zetPositie } from "../../hass/actions.js";

const KLEUR = { light: "orange", switch: "green", fan: "teal", cover: "indigo", climate: "red", media_player: "pink" };

// Regel in de stijl van de Instellingen-app voor elk soort apparaat: icoon, naam, status en
// de passende bediening (schakelaar of −/+). Dimbare lampen en gordijnen klappen open met regelaars.
// Zet meerdere regels in een <Glass className="entity-rows"> voor een groep met scheidingslijnen.
// open/onToggleOpen: optioneel, om maar één regel tegelijk open te hebben.
export default function EntityRow({ entity, name, open: openVan, onToggleOpen }) {
  const { hass } = useHass();
  const [eigenOpen, setEigenOpen] = useState(false);
  const open = openVan ?? eigenOpen;
  const wissel = onToggleOpen ?? (() => setEigenOpen(!eigenOpen));

  const domein = domeinVan(entity.entity_id);
  const Icon = DOMEIN_ICONEN[domein];
  const a = entity.attributes;
  const label = name ?? naam(entity);
  const uitklapbaar = (domein === "light" && kanDimmen(entity)) || domein === "cover";
  const status =
    domein === "climate" ? `${getalNL(a.current_temperature)}° → ${getalNL(a.temperature)}°`
    : domein === "cover" ? `${a.current_position ?? 0}% open`
    : domein === "media_player" ? (a.media_title ?? entity.state)
    : statusTekst(entity);

  return (
    <div className={`entity-row ${open ? "is-open" : ""}`}>
      <div className="entity-row-main" onClick={uitklapbaar ? wissel : undefined} role={uitklapbaar ? "button" : undefined}>
        <span className="entity-row-icon" style={{ background: `var(--${KLEUR[domein] ?? "gray"})` }}>
          {Icon && <Icon size={18} weight="fill" />}
        </span>
        <span className="entity-row-text">
          <span className="entity-row-name">{label}</span>
          <span className="entity-row-status">{status}</span>
        </span>
        {["light", "switch", "fan"].includes(domein) && (
          <Switch checked={isAan(entity)} label={label} disabled={isOnbereikbaar(entity)} onChange={() => toggle(hass, entity)} />
        )}
        {domein === "climate" && (
          <Stepper compact value={a.temperature} min={a.min_temp} max={a.max_temp} step={a.target_temp_step ?? 0.5}
            format={(v) => `${getalNL(v)}°`} onChange={(v) => zetDoeltemp(hass, entity, v)} />
        )}
      </div>
      {open && domein === "light" && (
        <div className="entity-row-extra">
          <LevelSlider className="entity-row-slider" value={helderheid(entity)} label="Helderheid" live onChange={(p) => zetHelderheid(hass, entity, p)} />
          {kanKleurtemp(entity) && <KelvinSlider entity={entity} />}
        </div>
      )}
      {open && domein === "cover" && (
        <div className="entity-row-extra">
          <LevelSlider className="entity-row-slider" value={a.current_position ?? 0} label="Positie" marker={a._echtePositie} onChange={(p) => zetPositie(hass, entity, p)} />
        </div>
      )}
    </div>
  );
}
