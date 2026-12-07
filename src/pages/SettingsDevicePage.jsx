import { ArrowsLeftRight, CaretLeft, Lightbulb, MinusCircle, TextAa } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import Glass from "../components/Glass/Glass.jsx";
import ListGroup from "../components/ListGroup/ListGroup.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import Switch from "../components/controls/Switch/Switch.jsx";
import Select from "../components/controls/Select/Select.jsx";
import TextField from "../components/controls/TextField/TextField.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack } from "../hass/navigation.js";
import { domeinVan, naam } from "../hass/selectors.js";
import { indelingVoorBewerken, wijzigApparaat, zetApparaat } from "../settings/indeling.js";
import { useInstellingen } from "../settings/store.js";
import { GevaarKnop, RijIcoon } from "./SettingsPage.jsx";
import { apparaatWeergave } from "./SettingsRoomPage.jsx";

// het tandwiel › een ruimte › een apparaat: andere naam, als lamp tonen, verplaatsen of eruit halen.
export default function SettingsDevicePage({ areaId, entityId }) {
  const { hass } = useHass();
  const { status } = useInstellingen();
  const terugNaar = useGoBack(`/instellingen/ruimte/${encodeURIComponent(areaId)}`);
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;
  const indeling = indelingVoorBewerken(hass);
  const ruimte = indeling.find((r) => r.apparaten.some((o) => o.entity === entityId));
  const opgave = ruimte?.apparaten.find((o) => o.entity === entityId);

  if (hass.user?.is_admin !== true || !opgave) {
    return (
      <Page title="Apparaat" leading={terug}>
        <Section note="Dit apparaat staat niet (meer) in een ruimte." />
      </Page>
    );
  }

  const e = hass.states[entityId];
  const { label } = apparaatWeergave(hass, opgave);
  const domein = domeinVan(entityId);
  const wijzig = (fn) => wijzigApparaat(hass, entityId, fn);

  return (
    <Page title={label} subtitle={ruimte.naam} leading={terug} className="settings">
      <fieldset className="settings-body" disabled={status === "laden" || status === "te-oud"}>
        <Section note={`Laat leeg voor de naam uit Home Assistant${e ? ` (${naam(e)})` : ""}. Alleen dit dashboard gebruikt deze naam.`}>
          <Glass className="list-group">
            <label className="list-row">
              <RijIcoon icon={TextAa} tone="blue" />
              <span className="settings-veldnaam">Naam</span>
              <TextField
                label="Naam van het apparaat"
                value={opgave.naam ?? ""}
                placeholder={e ? naam(e) : entityId}
                onChange={(t) => wijzig((o) => ({ ...o, naam: t || undefined }))}
              />
            </label>
          </Glass>
        </Section>

        {(domein === "switch" || domein === "fan") && (
          <Section note="Bijvoorbeeld een stekker met een lamp erin: dan krijgt hij een lampknop en staat hij bij de lampen.">
            <ListGroup
              rows={[
                {
                  icon: Lightbulb, tone: "yellow", label: "Tonen als lamp",
                  value: (
                    <Switch
                      checked={opgave.als === "lamp"}
                      label="Tonen als lamp"
                      onChange={(aan) => wijzig((o) => ({ ...o, als: aan ? "lamp" : undefined }))}
                    />
                  ),
                },
              ]}
            />
          </Section>
        )}

        <Section>
          <ListGroup
            rows={[
              {
                icon: ArrowsLeftRight, tone: "indigo", label: "Ruimte",
                value: (
                  <Select
                    label="Ruimte"
                    value={ruimte.id}
                    options={indeling.map((r) => ({ value: r.id, label: r.naam }))}
                    onChange={(id) => {
                      if (!id || id === ruimte.id) return;
                      terugNaar();
                      zetApparaat(hass, entityId, id);
                    }}
                  />
                ),
              },
            ]}
          />
        </Section>

        <Section note={e ? `In Home Assistant: ${entityId}` : `${entityId} bestaat niet meer in Home Assistant.`}>
          <GevaarKnop
            icon={MinusCircle}
            label={`Uit ${ruimte.naam} halen`}
            onClick={() => {
              terugNaar();
              zetApparaat(hass, entityId, null);
            }}
          />
        </Section>
      </fieldset>
    </Page>
  );
}
