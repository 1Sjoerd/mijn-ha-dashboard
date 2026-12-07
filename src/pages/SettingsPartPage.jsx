import { CaretLeft, TextAa, Trash } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import Glass from "../components/Glass/Glass.jsx";
import ListGroup from "../components/ListGroup/ListGroup.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import Select from "../components/controls/Select/Select.jsx";
import TextField from "../components/controls/TextField/TextField.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack } from "../hass/navigation.js";
import { naam } from "../hass/selectors.js";
import { ONDERDELEN } from "../onderdelen/catalogus.jsx";
import { indelingVoorBewerken, verwijderOnderdeel, wijzigOnderdeel } from "../settings/indeling.js";
import { useInstellingen } from "../settings/store.js";
import { GevaarKnop, RijIcoon } from "./SettingsPage.jsx";

// het tandwiel › een ruimte › een extra onderdeel: wat het toont, titel, verwijderen.
export default function SettingsPartPage({ areaId, partId }) {
  const { hass } = useHass();
  const { status } = useInstellingen();
  const terugNaar = useGoBack(`/instellingen/ruimte/${encodeURIComponent(areaId)}`);
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;
  const ruimte = indelingVoorBewerken(hass).find((r) => r.id === areaId);
  const onderdeel = ruimte?.onderdelen.find((o) => o.id === partId);
  const soort = onderdeel && ONDERDELEN[onderdeel.type];

  if (hass.user?.is_admin !== true || !onderdeel) {
    return (
      <Page title="Onderdeel" leading={terug}>
        <Section note="Dit onderdeel bestaat niet (meer)." />
      </Page>
    );
  }

  const wijzig = (fn) => wijzigOnderdeel(hass, areaId, partId, fn);
  const e = onderdeel.entity && hass.states[onderdeel.entity];
  const keuzes = soort?.past
    ? Object.values(hass.states)
        .filter(soort.past)
        .map((x) => ({ value: x.entity_id, label: naam(x) }))
        .sort((a, b) => a.label.localeCompare(b.label, "nl"))
    : [];
  if (onderdeel.entity && !e) keuzes.unshift({ value: onderdeel.entity, label: `${onderdeel.entity} (niet gevonden)` });

  return (
    <Page title={soort?.naam ?? onderdeel.type} subtitle={ruimte.naam} leading={terug} className="settings">
      <fieldset className="settings-body" disabled={status === "laden" || status === "te-oud"}>
        {!soort && <Section note="Dit soort onderdeel bestaat niet meer in deze versie van het dashboard." />}
        {soort?.past && (
          <Section note={soort.uitleg}>
            <ListGroup
              rows={[
                {
                  icon: soort.icon, tone: soort.tint, label: "Toont",
                  value: (
                    <Select label="Toont" value={onderdeel.entity ?? null} options={keuzes}
                      onChange={(v) => v && wijzig((o) => ({ ...o, entity: v }))} />
                  ),
                },
              ]}
            />
          </Section>
        )}
        {soort?.titel && (
          <Section note="Laat leeg voor de naam uit Home Assistant.">
            <Glass className="list-group">
              <label className="list-row">
                <RijIcoon icon={TextAa} tone="blue" />
                <span className="settings-veldnaam">Titel</span>
                <TextField
                  label="Titel"
                  value={onderdeel.titel ?? ""}
                  placeholder={e ? naam(e) : "Titel"}
                  onChange={(t) => wijzig((o) => ({ ...o, titel: t || undefined }))}
                />
              </label>
            </Glass>
          </Section>
        )}
        <Section>
          <GevaarKnop
            icon={Trash}
            label="Onderdeel verwijderen"
            onClick={() => {
              terugNaar();
              verwijderOnderdeel(hass, areaId, partId);
            }}
          />
        </Section>
      </fieldset>
    </Page>
  );
}
