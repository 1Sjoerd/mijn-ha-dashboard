import { useState } from "react";
import { CaretDown, Flame, Power, Sun, Thermometer } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";
import ThermostatDial from "../controls/ThermostatDial/ThermostatDial.jsx";
import Stepper from "../controls/Stepper/Stepper.jsx";
import Segmented from "../controls/Segmented/Segmented.jsx";
import { useHass } from "../../hass/HassContext.jsx";
import { ACTIE_TEKST, HVAC_TEKST, getalNL } from "../../hass/selectors.js";
import { zetDoeltemp, zetModus } from "../../hass/actions.js";

const MODUS_ICONEN = { off: Power, heat: Flame, auto: Sun, heat_cool: Sun, cool: Thermometer };

// Thermostaat van een ruimte. Dicht: huidige temperatuur + gewenste temperatuur met – / +.
// Tik op de kaart om open te klappen naar de grote draaiknop en de modus.
export default function ThermostatCard({ entity, name }) {
  const { hass } = useHass();
  const [open, setOpen] = useState(false);
  const a = entity.attributes;
  const uit = entity.state === "off";
  const tone = uit ? "gray" : entity.state === "cool" ? "blue" : "orange";
  const status = uit ? "Uit" : ACTIE_TEKST[a.hvac_action] ?? HVAC_TEKST[entity.state];
  const stap = a.target_temp_step ?? 0.5;

  return (
    <Glass className={`thermo-card ${open ? "is-open" : ""} ${a.hvac_action === "heating" ? "is-heating" : ""}`} style={{ "--tone": `var(--${tone})` }}>
      <div className="thermo-card-head" role="button" tabIndex={0} aria-expanded={open}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(!open))}
      >
        <span className="thermo-card-icon"><Flame size={22} weight="fill" /></span>
        <span className="thermo-card-text">
          <span className="thermo-card-name">{name ?? a.friendly_name}</span>
          <span className="thermo-card-status">
            {status} · nu {getalNL(a.current_temperature)}°
          </span>
        </span>
        {!open && !uit && (
          <span onClick={(e) => e.stopPropagation()}>
            <Stepper
              compact
              value={a.temperature}
              min={a.min_temp}
              max={a.max_temp}
              step={stap}
              format={(v) => `${getalNL(v)}°`}
              onChange={(v) => zetDoeltemp(hass, entity, v)}
            />
          </span>
        )}
        <CaretDown size={16} weight="bold" className="thermo-card-caret" />
      </div>

      {open && (
        <div className="thermo-card-body">
          <ThermostatDial
            value={a.temperature}
            current={a.current_temperature}
            min={a.min_temp}
            max={a.max_temp}
            step={stap}
            tone={tone}
            size={230}
            sublabel={status}
            disabled={uit}
            onChange={(v) => zetDoeltemp(hass, entity, v)}
          />
          <Segmented
            label="Modus"
            value={entity.state}
            onChange={(m) => zetModus(hass, entity, m)}
            options={(a.hvac_modes ?? []).map((m) => ({ value: m, label: HVAC_TEKST[m] ?? m, icon: MODUS_ICONEN[m] }))}
          />
        </div>
      )}
    </Glass>
  );
}
