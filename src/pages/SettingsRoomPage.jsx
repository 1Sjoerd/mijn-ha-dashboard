import { CaretLeft, CaretRight, Drop, Eye, Lightbulb, Plus, TextAa, Thermometer, Trash } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import ListGroup from "../components/ListGroup/ListGroup.jsx";
import Glass from "../components/Glass/Glass.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import SortableList from "../components/SortableList/SortableList.jsx";
import Switch from "../components/controls/Switch/Switch.jsx";
import Select from "../components/controls/Select/Select.jsx";
import TextField from "../components/controls/TextField/TextField.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack, useNavigate } from "../hass/navigation.js";
import { domeinVan, entiteiten, naam, plekInCarrousel, ruimtes } from "../hass/selectors.js";
import { DOMEIN_ICONEN, KAMER_KLEUREN, RUIMTE_ICONEN, kamerKleur, ruimteIcoon } from "../icons/index.js";
import { ONDERDELEN } from "../onderdelen/catalogus.jsx";
import { indelingVoorBewerken, verwijderRuimte, wijzigRuimte } from "../settings/indeling.js";
import { bewaar, useInstellingen } from "../settings/store.js";
import { GevaarKnop, RijIcoon, metOfZonder } from "./SettingsPage.jsx";

export const TINT_VAN_DOMEIN = { light: "yellow", switch: "green", fan: "teal", cover: "indigo", media_player: "pink" };

// Naam en icoon in een lijstje, voor een apparaat uit de indeling.
export function apparaatWeergave(hass, opgave) {
  const e = hass.states[opgave.entity];
  const domein = domeinVan(opgave.entity);
  const lamp = domein === "light" || opgave.als === "lamp";
  return {
    entity: e,
    label: opgave.naam || (e ? naam(e) : opgave.entity),
    icon: lamp ? Lightbulb : DOMEIN_ICONEN[domein] ?? Lightbulb,
    tint: lamp ? "yellow" : TINT_VAN_DOMEIN[domein] ?? "gray",
  };
}

// het tandwiel rechtsboven › een ruimte: naam, icoon, apparaten, klimaat, extra onderdelen,
// wat er op de kaart staat, verbergen en verwijderen.
export default function SettingsRoomPage({ areaId }) {
  const { hass } = useHass();
  const navigate = useNavigate();
  const { waarden, status } = useInstellingen();
  const terugNaar = useGoBack("/instellingen");
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;
  const ruimte = ruimtes(hass, { ookVerborgen: true }).find((r) => r.id === areaId);
  const opgave = indelingVoorBewerken(hass).find((r) => r.id === areaId);

  if (hass.user?.is_admin !== true || !ruimte || !opgave) {
    return (
      <Page title="Instellingen" leading={terug}>
        <Section note={ruimte ? "Alleen beheerders kunnen dit wijzigen." : "Deze ruimte bestaat niet (meer)."} />
      </Page>
    );
  }

  const c = waarden.carrousel;
  const zichtbaar = !waarden.verborgenRuimtes.includes(ruimte.id);
  const zet = (wijzig) => bewaar(hass, wijzig);
  const wijzig = (fn) => wijzigRuimte(hass, ruimte.id, fn);
  const zetKaart = (veld, aan) =>
    zet((w) => ({ ...w, carrousel: { ...w.carrousel, [veld]: metOfZonder(w.carrousel[veld], ruimte.id, !aan) } }));
  const kanNiet = status === "laden" || status === "te-oud";
  const hier = `/instellingen/ruimte/${encodeURIComponent(ruimte.id)}`;
  const HuidigIcoon = ruimteIcoon(ruimte);
  // Automatische kleur = die van de plek in de carrousel (verborgen kamer: alsof hij vooraan staat).
  const automatisch = kamerKleur(null, Math.max(0, plekInCarrousel(hass, ruimte.id)));
  const kleur = kamerKleur(opgave, Math.max(0, plekInCarrousel(hass, ruimte.id)));
  const eigenKleur = KAMER_KLEUREN.some((k) => k.id === opgave.kleur);

  // Klimaat: thermostaat en sensoren om uit te kiezen.
  const opties = (lijst, leeg) => [{ value: null, label: leeg }, ...lijst.map((e) => ({ value: e.entity_id, label: naam(e) }))];
  const metKlasse = (k) => entiteiten(hass, "sensor").filter((e) => e.attributes.device_class === k);
  const vanThermostaat = opgave.thermostaat ? "Van de thermostaat" : "Geen";

  const kaartRijen = [
    ruimte.temperatuur && {
      icon: Thermometer, tone: "orange", label: "Temperatuur",
      value: (
        <Switch
          checked={c.temperatuur && !c.zonderTemperatuur.includes(ruimte.id)}
          disabled={!c.temperatuur}
          label="Temperatuur op de kaart"
          onChange={(aan) => zetKaart("zonderTemperatuur", aan)}
        />
      ),
    },
    ruimte.vochtigheid && {
      icon: Drop, tone: "teal", label: "Luchtvochtigheid",
      value: (
        <Switch
          checked={c.vochtigheid && !c.zonderVochtigheid.includes(ruimte.id)}
          disabled={!c.vochtigheid}
          label="Luchtvochtigheid op de kaart"
          onChange={(aan) => zetKaart("zonderVochtigheid", aan)}
        />
      ),
    },
  ].filter(Boolean);

  const kaartUitleg =
    !c.temperatuur || !c.vochtigheid ? "Wat grijs is, staat voor alle kaarten tegelijk uit (vorige scherm)." : null;

  return (
    <Page title={ruimte.naam} subtitle="Instellingen" leading={terug} className="settings">
      <fieldset className="settings-body" disabled={kanNiet}>
        <Section
          title="Naam, icoon en kleur"
          note="De kleur zie je op de kaart en als achtergrond zodra deze kamer gekozen is. Automatisch = de kleur van zijn plek in de carrousel; die verandert als je de volgorde wijzigt."
        >
          <Glass className="list-group">
            <label className="list-row">
              <RijIcoon icon={TextAa} tone="blue" />
              <span className="settings-veldnaam">Naam</span>
              <TextField
                label="Naam van de ruimte"
                value={opgave.naam}
                placeholder="Naam"
                onChange={(t) => t && wijzig((r) => ({ ...r, naam: t }))}
              />
            </label>
          </Glass>
          <Glass className="settings-iconen" role="radiogroup" aria-label="Icoon" style={{ "--kamer": `var(--${kleur})` }}>
            {RUIMTE_ICONEN.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={Icon === HuidigIcoon}
                aria-label={label}
                title={label}
                onClick={() => wijzig((r) => ({ ...r, icoon: id }))}
              >
                <Icon size={22} weight="fill" />
              </button>
            ))}
          </Glass>
          <Glass className="settings-kleuren" role="radiogroup" aria-label="Kleur">
            <button
              type="button"
              role="radio"
              aria-checked={!eigenKleur}
              aria-label="Automatisch"
              title="Automatisch"
              className="is-auto"
              style={{ "--kleur": `var(--${automatisch})` }}
              onClick={() => wijzig(({ kleur: _weg, ...r }) => r)}
            >
              A
            </button>
            {KAMER_KLEUREN.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={opgave.kleur === id}
                aria-label={label}
                title={label}
                style={{ "--kleur": `var(--${id})` }}
                onClick={() => wijzig((r) => ({ ...r, kleur: id }))}
              />
            ))}
          </Glass>
        </Section>

        <Section
          title="Lampen en apparaten"
          note="Tik op een apparaat om het een andere naam te geven, als lamp te tonen of naar een andere ruimte te verplaatsen. Sleep aan het greepje voor de volgorde."
        >
          {opgave.apparaten.length > 0 && (
            <SortableList
              items={opgave.apparaten.map((o) => ({ id: o.entity, ...apparaatWeergave(hass, o) }))}
              onReorder={(ids) =>
                wijzig((r) => ({ ...r, apparaten: ids.map((id) => r.apparaten.find((o) => o.entity === id)).filter(Boolean) }))
              }
              onSelect={(item) => navigate(`${hier}/apparaat/${encodeURIComponent(item.id)}`)}
              renderRow={({ label, icon, tint, entity }) => (
                <>
                  <RijIcoon icon={icon} tone={entity ? tint : "gray"} />
                  <span className={`list-row-label ${entity ? "" : "is-dim"}`}>{label}</span>
                  {!entity && <span className="list-row-value">Niet gevonden</span>}
                  <CaretRight size={14} weight="bold" className="list-row-chevron" />
                </>
              )}
            />
          )}
          <ListGroup
            rows={[{ icon: Plus, tone: "green", label: "Apparaten kiezen", onClick: () => navigate(`${hier}/apparaten`) }]}
          />
        </Section>

        <Section title="Klimaat" note="Zonder eigen sensor komen temperatuur en luchtvochtigheid van de thermostaat.">
          <ListGroup
            rows={[
              {
                icon: Thermometer, tone: "red", label: "Thermostaat",
                value: (
                  <Select label="Thermostaat" value={opgave.thermostaat ?? null} options={opties(entiteiten(hass, "climate"), "Geen")}
                    onChange={(v) => wijzig((r) => ({ ...r, thermostaat: v }))} />
                ),
              },
              {
                icon: Thermometer, tone: "orange", label: "Temperatuur",
                value: (
                  <Select label="Temperatuursensor" value={opgave.temperatuur ?? null} options={opties(metKlasse("temperature"), vanThermostaat)}
                    onChange={(v) => wijzig((r) => ({ ...r, temperatuur: v }))} />
                ),
              },
              {
                icon: Drop, tone: "teal", label: "Luchtvochtigheid",
                value: (
                  <Select label="Vochtigheidssensor" value={opgave.vochtigheid ?? null} options={opties(metKlasse("humidity"), vanThermostaat)}
                    onChange={(v) => wijzig((r) => ({ ...r, vochtigheid: v }))} />
                ),
              },
            ]}
          />
        </Section>

        <Section
          title="Extra onderdelen"
          note={
            c.verborgenBlokken.includes("onderdelen")
              ? "Het blok Extra onderdelen staat uit (vorige scherm, Onder de ruimtekaarten)."
              : "Staan onder de ruimtekaart als deze ruimte gekozen is, bijvoorbeeld het weer of een mediaspeler."
          }
        >
          {opgave.onderdelen.length > 0 && (
            <SortableList
              items={opgave.onderdelen.map((o) => {
                const soort = ONDERDELEN[o.type];
                const e = o.entity && hass.states[o.entity];
                return { id: o.id, label: soort?.naam ?? o.type, soort, detail: o.titel || (e ? naam(e) : o.entity) };
              })}
              onReorder={(ids) =>
                wijzig((r) => ({ ...r, onderdelen: ids.map((id) => r.onderdelen.find((o) => o.id === id)).filter(Boolean) }))
              }
              onSelect={(item) => navigate(`${hier}/onderdeel/${item.id}`)}
              renderRow={({ label, soort, detail }) => (
                <>
                  <RijIcoon icon={soort?.icon ?? Plus} tone={soort?.tint ?? "gray"} />
                  <span className="list-row-label">
                    {label}
                    {detail && <small className="settings-sub">{detail}</small>}
                  </span>
                  <CaretRight size={14} weight="bold" className="list-row-chevron" />
                </>
              )}
            />
          )}
          <ListGroup
            rows={[{ icon: Plus, tone: "green", label: "Onderdeel toevoegen", onClick: () => navigate(`${hier}/onderdelen`) }]}
          />
        </Section>

        <Section note="Een verborgen ruimte verschijnt nergens in het dashboard. In Home Assistant zelf blijft alles gewoon werken.">
          <ListGroup
            rows={[
              {
                icon: Eye, tone: zichtbaar ? "blue" : "gray", label: "Tonen in dashboard",
                value: (
                  <Switch
                    checked={zichtbaar}
                    label="Tonen in dashboard"
                    onChange={(aan) =>
                      zet((w) => ({ ...w, verborgenRuimtes: metOfZonder(w.verborgenRuimtes, ruimte.id, !aan) }))
                    }
                  />
                ),
              },
            ]}
          />
        </Section>
        {kaartRijen.length > 0 && (
          <Section title="Op de kaart" note={kaartUitleg}>
            <ListGroup rows={kaartRijen} />
          </Section>
        )}

        <Section note="De apparaten zelf blijven gewoon in Home Assistant bestaan.">
          <GevaarKnop
            icon={Trash}
            label="Ruimte verwijderen"
            nogmaals={`Tik nogmaals om ${ruimte.naam} te verwijderen`}
            onClick={() => {
              terugNaar();
              verwijderRuimte(hass, ruimte.id);
            }}
          />
        </Section>
      </fieldset>
    </Page>
  );
}
