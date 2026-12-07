import { Drop, Thermometer } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import StatCard from "../components/StatCard/StatCard.jsx";
import SidebarButton from "../components/SidebarButton/SidebarButton.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { buitenSensor, graden, procent, ruimtes } from "../hass/selectors.js";

export default function ClimatePage() {
  const { hass } = useHass();
  const buiten = buitenSensor(hass);
  const binnen = ruimtes(hass).filter((r) => r.temperatuur?.entity_id !== buiten?.entity_id);
  const metTemp = binnen.filter((r) => r.temperatuur);
  const metVocht = binnen.filter((r) => r.vochtigheid);

  return (
    <Page
      title="Klimaat"
      subtitle={buiten ? `Buiten ${graden(buiten)}` : undefined}
      leading={<SidebarButton />}
    >
      {metTemp.length > 0 && (
        <Section title="Temperatuur">
          <div className="grid-2">
            {metTemp.map((r) => (
              <StatCard key={r.id} icon={Thermometer} value={graden(r.temperatuur)} label={r.naam} />
            ))}
          </div>
        </Section>
      )}
      {metVocht.length > 0 && (
        <Section title="Luchtvochtigheid">
          <div className="grid-2">
            {metVocht.map((r) => (
              <StatCard key={r.id} icon={Drop} tone="blue" value={procent(r.vochtigheid)} label={r.naam} />
            ))}
          </div>
        </Section>
      )}
    </Page>
  );
}
