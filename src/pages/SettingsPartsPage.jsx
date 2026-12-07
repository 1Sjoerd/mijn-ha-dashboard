import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import Glass from "../components/Glass/Glass.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack, useNavigate } from "../hass/navigation.js";
import { ONDERDELEN, eersteDiePast } from "../onderdelen/catalogus.jsx";
import { indelingVoorBewerken, nieuwOnderdeel } from "../settings/indeling.js";
import { useInstellingen } from "../settings/store.js";
import { RijIcoon } from "./SettingsPage.jsx";

// het tandwiel › een ruimte › Onderdeel toevoegen: kies een soort onderdeel uit de catalogus
// (src/onderdelen/catalogus.jsx). Daarna kies je welke lamp, speler, sensor enz. het toont.
export default function SettingsPartsPage({ areaId }) {
  const { hass } = useHass();
  const navigate = useNavigate();
  const { status } = useInstellingen();
  const hier = `/instellingen/ruimte/${encodeURIComponent(areaId)}`;
  const terugNaar = useGoBack(hier);
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;
  const ruimte = indelingVoorBewerken(hass).find((r) => r.id === areaId);

  if (hass.user?.is_admin !== true || !ruimte) {
    return (
      <Page title="Onderdeel toevoegen" leading={terug}>
        <Section note="Deze ruimte bestaat niet (meer)." />
      </Page>
    );
  }

  const kies = (type, soort) => {
    const entity = eersteDiePast(hass, soort);
    const id = nieuwOnderdeel(hass, areaId, { type, ...(entity ? { entity } : {}) });
    // Iets te kiezen (welke entiteit, titel)? Dan meteen daarheen; terug gaat naar de ruimte.
    if (soort.past || soort.titel) navigate(`${hier}/onderdeel/${id}`, { replace: true });
    else terugNaar();
  };

  return (
    <Page title="Onderdeel toevoegen" subtitle={ruimte.naam} leading={terug} className="settings">
      <Section note="Zelf een nieuw soort onderdeel maken kan in src/onderdelen/catalogus.jsx (daarna bouwen en naar Home Assistant kopiëren).">
        <Glass className="list-group">
          {Object.entries(ONDERDELEN).map(([type, soort]) => {
            const kan = !soort.past || eersteDiePast(hass, soort);
            return (
              <button
                key={type}
                type="button"
                className="list-row"
                disabled={!kan || status === "laden"}
                onClick={() => kies(type, soort)}
              >
                <RijIcoon icon={soort.icon} tone={kan ? soort.tint : "gray"} />
                <span className={`list-row-label ${kan ? "" : "is-dim"}`}>
                  {soort.naam}
                  <small className="settings-sub">{kan ? soort.uitleg : "Niets in Home Assistant dat hierbij past"}</small>
                </span>
                {kan && <CaretRight size={14} weight="bold" className="list-row-chevron" />}
              </button>
            );
          })}
        </Glass>
      </Section>
    </Page>
  );
}
