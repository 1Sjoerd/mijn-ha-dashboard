import { CaretLeft, Drop, Power, Thermometer } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import EntityTile from "../components/EntityTile/EntityTile.jsx";
import StatCard from "../components/StatCard/StatCard.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack } from "../hass/navigation.js";
import { graden, korteNaam, procent, ruimtes, zetUit } from "../hass/selectors.js";

// Detailscherm van één ruimte, bijv. /thuis/ruimtes/keuken
export default function RoomPage({ areaId }) {
  const { hass } = useHass();
  const ruimte = ruimtes(hass).find((r) => r.id === areaId);
  const terugNaar = useGoBack("/ruimtes");
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;

  if (!ruimte) {
    return (
      <Page title="Niet gevonden" leading={terug}>
        <p>Deze ruimte bestaat niet (meer).</p>
      </Page>
    );
  }

  return (
    <Page
      title={ruimte.naam}
      subtitle={ruimte.aan ? `${ruimte.aan} aan` : "Alles uit"}
      leading={terug}
      trailing={
        ruimte.aan > 0 && (
          <GlassButton icon={Power} label="Alles uit" onClick={() => zetUit(hass, ruimte.apparaten)} />
        )
      }
    >
      {(ruimte.temperatuur || ruimte.vochtigheid) && (
        <div className="grid-2">
          {ruimte.temperatuur && (
            <StatCard icon={Thermometer} value={graden(ruimte.temperatuur)} label="Temperatuur" />
          )}
          {ruimte.vochtigheid && (
            <StatCard icon={Drop} tone="blue" value={procent(ruimte.vochtigheid)} label="Luchtvochtigheid" />
          )}
        </div>
      )}

      {ruimte.apparaten.length > 0 && (
        <Section title="Apparaten">
          <div className="grid-2">
            {ruimte.apparaten.map((e) => (
              <EntityTile key={e.entity_id} entity={e} name={korteNaam(e, ruimte.naam)} />
            ))}
          </div>
        </Section>
      )}
    </Page>
  );
}
