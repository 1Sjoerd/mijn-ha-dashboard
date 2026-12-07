import { useState } from "react";
import { CaretLeft, CheckCircle, Circle } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import Glass from "../components/Glass/Glass.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack } from "../hass/navigation.js";
import { domeinVan, naam, zichtbaar } from "../hass/selectors.js";
import { indelingVoorBewerken, zetApparaat } from "../settings/indeling.js";
import { useInstellingen } from "../settings/store.js";
import { RijIcoon } from "./SettingsPage.jsx";
import { apparaatWeergave } from "./SettingsRoomPage.jsx";

// Soorten apparaten die in een ruimte kunnen. Mediaspelers, het weer enz. gaan via "Onderdeel toevoegen".
const KIESBAAR = ["light", "switch", "fan", "cover"];

// het tandwiel › een ruimte › Apparaten kiezen: aanvinken wat in deze ruimte hoort.
// Een apparaat hoort bij één ruimte; aanvinken haalt het uit de ruimte waar het eerst stond.
export default function SettingsDevicesPage({ areaId }) {
  const { hass } = useHass();
  const { status } = useInstellingen();
  const [zoek, setZoek] = useState("");
  const terugNaar = useGoBack(`/instellingen/ruimte/${encodeURIComponent(areaId)}`);
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;
  const indeling = indelingVoorBewerken(hass);
  const ruimte = indeling.find((r) => r.id === areaId);

  if (hass.user?.is_admin !== true || !ruimte) {
    return (
      <Page title="Apparaten" leading={terug}>
        <Section note="Deze ruimte bestaat niet (meer)." />
      </Page>
    );
  }

  // Waar staat elk apparaat nu?
  const waar = new Map();
  for (const r of indeling) for (const o of r.apparaten) waar.set(o.entity, { ruimte: r, opgave: o });

  const term = zoek.trim().toLowerCase();
  const alle = Object.values(hass.states)
    .filter((e) => KIESBAAR.includes(domeinVan(e.entity_id)) && zichtbaar(hass, e.entity_id))
    .map((e) => {
      const plek = waar.get(e.entity_id);
      const weergave = apparaatWeergave(hass, plek?.opgave ?? { entity: e.entity_id });
      return { e, plek, ...weergave };
    })
    .filter(({ e, label }) => !term || label.toLowerCase().includes(term) || e.entity_id.includes(term))
    .sort((a, b) => a.label.localeCompare(b.label, "nl"));

  const hierin = alle.filter((x) => x.plek?.ruimte.id === areaId);
  const elders = alle.filter((x) => x.plek?.ruimte.id !== areaId);

  const rij = ({ e, plek, label, icon, tint }) => {
    const aan = plek?.ruimte.id === areaId;
    return (
      <button
        key={e.entity_id}
        type="button"
        className="list-row"
        role="checkbox"
        aria-checked={aan}
        disabled={status === "laden"}
        onClick={() => zetApparaat(hass, e.entity_id, aan ? null : areaId)}
      >
        <RijIcoon icon={icon} tone={tint} />
        <span className="list-row-label">
          {label}
          <small className="settings-sub">{plek && !aan ? `Nu in ${plek.ruimte.naam}` : e.entity_id}</small>
        </span>
        {aan ? (
          <CheckCircle size={24} weight="fill" color="var(--blue)" />
        ) : (
          <Circle size={24} color="var(--label-3)" />
        )}
      </button>
    );
  };

  return (
    <Page title="Apparaten" subtitle={ruimte.naam} leading={terug} className="settings">
      <SearchField value={zoek} onChange={setZoek} placeholder="Zoek een lamp of apparaat" />
      {hierin.length > 0 && (
        <Section title={`In ${ruimte.naam}`}>
          <Glass className="list-group">{hierin.map(rij)}</Glass>
        </Section>
      )}
      <Section
        title={hierin.length ? "Toevoegen" : undefined}
        note="Lampen, stekkers, ventilatoren en gordijnen. Een apparaat staat in één ruimte: aanvinken verplaatst het hierheen."
      >
        {elders.length ? (
          <Glass className="list-group">{elders.map(rij)}</Glass>
        ) : (
          <p className="home-leeg">Niets gevonden.</p>
        )}
      </Section>
    </Page>
  );
}
