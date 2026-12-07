import { useState } from "react";
import { CaretLeft, Drop, Thermometer } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import Glass from "../components/Glass/Glass.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import Chip from "../components/Chip/Chip.jsx";
import EntityTile from "../components/EntityTile/EntityTile.jsx";
import RoomCard from "../components/RoomCard/RoomCard.jsx";
import StatCard from "../components/StatCard/StatCard.jsx";
import LightBar from "../components/LightBar/LightBar.jsx";
import WeatherChip from "../components/WeatherChip/WeatherChip.jsx";
import SceneButton from "../components/SceneButton/SceneButton.jsx";
import ThermostatCard from "../components/ThermostatCard/ThermostatCard.jsx";
import CoverBar from "../components/CoverBar/CoverBar.jsx";
import LightPill from "../components/LightPill/LightPill.jsx";
import LightCard from "../components/LightCard/LightCard.jsx";
import LightsSummary from "../components/LightsSummary/LightsSummary.jsx";
import MiniPlayer from "../components/MiniPlayer/MiniPlayer.jsx";
import MediaWidget from "../components/MediaWidget/MediaWidget.jsx";
import ThermostatTile from "../components/ThermostatTile/ThermostatTile.jsx";
import ThermostatPresets from "../components/ThermostatPresets/ThermostatPresets.jsx";
import ThermostatPanel from "../components/ThermostatPanel/ThermostatPanel.jsx";
import ThermostatSentence from "../components/ThermostatSentence/ThermostatSentence.jsx";
import ThermoRingWidget from "../components/ThermoRingWidget/ThermoRingWidget.jsx";
import RoomClimateRow from "../components/RoomClimateRow/RoomClimateRow.jsx";
import EntityRow from "../components/EntityRow/EntityRow.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";
import { WidgetGrid } from "../components/Widget/Widget.jsx";
import ControlGrid, { ControlCell } from "../components/ControlGrid/ControlGrid.jsx";
import WeatherTile from "../components/WeatherTile/WeatherTile.jsx";
import WeatherWidget from "../components/WeatherWidget/WeatherWidget.jsx";
import EnergyWidget from "../components/EnergyWidget/EnergyWidget.jsx";
import SceneGrid from "../components/SceneGrid/SceneGrid.jsx";
import LightsOnTile from "../components/LightsOnTile/LightsOnTile.jsx";
import Presence from "../components/Presence/Presence.jsx";
import CoverWidget from "../components/CoverWidget/CoverWidget.jsx";
import RoomTemperatures from "../components/RoomTemperatures/RoomTemperatures.jsx";
import QuickToggles from "../components/QuickToggles/QuickToggles.jsx";
import BigClock from "../components/BigClock/BigClock.jsx";
import RoomAccordion from "../components/RoomAccordion/RoomAccordion.jsx";
import SuggestionCard from "../components/SuggestionCard/SuggestionCard.jsx";
import ActiveDevices from "../components/ActiveDevices/ActiveDevices.jsx";
import FilterChips from "../components/FilterChips/FilterChips.jsx";
import RoomWords from "../components/RoomWords/RoomWords.jsx";
import WeatherSentence from "../components/WeatherSentence/WeatherSentence.jsx";
import StatusChips from "../components/StatusChips/StatusChips.jsx";
import DateHeader from "../components/DateHeader/DateHeader.jsx";
import ListGroup from "../components/ListGroup/ListGroup.jsx";
import TabBar from "../components/TabBar/TabBar.jsx";
import SidebarButton from "../components/SidebarButton/SidebarButton.jsx";
import { TABS } from "../icons/index.js";
import SortableList from "../components/SortableList/SortableList.jsx";
import LevelSlider from "../components/controls/LevelSlider/LevelSlider.jsx";
import KelvinSlider from "../components/controls/KelvinSlider/KelvinSlider.jsx";
import RoundToggle from "../components/controls/RoundToggle/RoundToggle.jsx";
import Switch from "../components/controls/Switch/Switch.jsx";
import Stepper from "../components/controls/Stepper/Stepper.jsx";
import Segmented from "../components/controls/Segmented/Segmented.jsx";
import Select from "../components/controls/Select/Select.jsx";
import Ring from "../components/controls/Ring/Ring.jsx";
import Sparkline from "../components/controls/Sparkline/Sparkline.jsx";
import ThermostatDial from "../components/controls/ThermostatDial/ThermostatDial.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useGoBack } from "../hass/navigation.js";
import { useHistory } from "../hass/useHistory.js";
import { entiteiten, energie, hoofdThermostaat, isAan, kanDimmen, kanKleurtemp, ruimtes, scenes, vermogen } from "../hass/selectors.js";

const KLEUREN = ["orange", "yellow", "indigo", "teal", "blue", "green"];

// Naam van het onderdeel boven elk voorbeeld.
const Naam = ({ children }) => <code className="gallery-name">{children}</code>;
const Item = ({ naam, children, breed }) => (
  <div className={`gallery-item ${breed ? "is-wide" : ""}`}>
    <Naam>{naam}</Naam>
    {children}
  </div>
);

// Alleen in de testmodus (/componenten): alle bouwstenen bij elkaar, met nepdata, om te bekijken en te proberen.
export default function Gallery() {
  const { hass } = useHass();
  const terugNaar = useGoBack("/");
  const [zoek, setZoek] = useState("");
  const [filter, setFilter] = useState(null);
  const [open, setOpen] = useState(null);
  const [schakel, setSchakel] = useState(true);
  const [stap, setStap] = useState(20.5);
  const [seg, setSeg] = useState("a");
  const [keuze, setKeuze] = useState(null);
  const [lijst, setLijst] = useState([
    { id: "een", label: "Eerste" },
    { id: "twee", label: "Tweede" },
    { id: "drie", label: "Derde" },
  ]);
  const [niveau, setNiveau] = useState(40);
  const [tab, setTab] = useState("thuis");

  const lijstRuimtes = ruimtes(hass);
  const lampen = entiteiten(hass, "light").filter((l) => l.state !== "unavailable");
  const dimbaar = lampen.find((l) => kanDimmen(l) && kanKleurtemp(l)) ?? lampen[0];
  const thermo = hoofdThermostaat(hass);
  const media = entiteiten(hass, "media_player")[0];
  const gordijnen = entiteiten(hass, "cover");
  const watt = vermogen(hass);
  const kwh = energie(hass);
  const kamer = lijstRuimtes.find((r) => r.temperatuur && r.klimaat) ?? lijstRuimtes[0];
  const schakelaars = [...lampen, ...entiteiten(hass, "switch")];
  const punten = useHistory(kamer?.temperatuur?.entity_id);

  return (
    <Page
      title="Componenten"
      subtitle="Alle bouwstenen, alleen zichtbaar in de testmodus"
      leading={<GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />}
      className="gallery"
    >
      <Section title="Koppen">
        <Item naam="BigClock" breed><BigClock /></Item>
        <Item naam="WeatherSentence" breed><WeatherSentence /></Item>
        <Item naam="DateHeader" breed><DateHeader /></Item>
        <Item naam="LightsSummary" breed><LightsSummary /></Item>
        <Item naam="Presence" breed><Presence /></Item>
        <Item naam="SuggestionCard" breed><SuggestionCard /></Item>
        <Item naam="StatusChips" breed><StatusChips /></Item>
        <Item naam="WeatherChip · Chip" breed>
          <div className="chip-row"><WeatherChip metTekst /><Chip icon={Thermometer} tone="orange">Chip</Chip></div>
        </Item>
      </Section>

      <Section title="Ruimtes">
        <div className="gallery-grid">
          <Item naam="RoomCard"><RoomCard ruimte={kamer} onClick={() => {}} /></Item>
          <Item naam="RoomClimateRow"><RoomClimateRow ruimte={kamer} /></Item>
        </div>
        <Item naam="RoomAccordion (tik om open te klappen)" breed>
          <div className="room-accordions">
            {lijstRuimtes.slice(0, 4).map((r, i) => (
              <RoomAccordion key={r.id} ruimte={r} kleur={KLEUREN[i]} open={open === r.id} onToggle={() => setOpen(open === r.id ? null : r.id)} />
            ))}
          </div>
        </Item>
        <Item naam="RoomWords" breed><RoomWords ruimte={kamer} /></Item>
        <Item naam="FilterChips" breed>
          <FilterChips value={filter} onChange={setFilter} options={lijstRuimtes.map((r) => ({ value: r.id, label: r.naam }))} />
        </Item>
      </Section>

      <Section title="Licht">
        <div className="gallery-grid">
          <Item naam="LightBar"><LightBar entity={dimbaar} /></Item>
          <Item naam="LightCard"><LightCard entity={dimbaar} /></Item>
          <Item naam="LightPill"><div style={{ width: 96, height: 200 }}><LightPill entity={dimbaar} /></div></Item>
          <Item naam="EntityTile"><div className="grid-2">{schakelaars.slice(0, 2).map((e) => <EntityTile key={e.entity_id} entity={e} />)}</div></Item>
        </div>
        <Item naam="ActiveDevices" breed><ActiveDevices /></Item>
      </Section>

      <Section title="Klimaat">
        <div className="gallery-grid">
          <Item naam="ThermostatCard"><ThermostatCard entity={thermo} name="Thermostaat" /></Item>
          <Item naam="ThermostatTile"><ThermostatTile entity={thermo} /></Item>
          <Item naam="ThermostatPresets"><ThermostatPresets entity={thermo} /></Item>
          <Item naam="ThermostatSentence"><ThermostatSentence entity={thermo} /></Item>
          <Item naam="StatCard"><div className="grid-2"><StatCard icon={Thermometer} value="21,4°" label="Binnen" /><StatCard icon={Drop} tone="blue" value="48%" label="Vocht" /></div></Item>
        </div>
        <Item naam="ThermostatPanel" breed><ThermostatPanel entity={thermo} /></Item>
      </Section>

      <Section title="Media en gordijnen">
        <div className="gallery-grid">
          {media && <Item naam="MiniPlayer"><MiniPlayer entity={media} /></Item>}
          {media && <Item naam="MediaWidget"><MediaWidget entity={media} /></Item>}
          {gordijnen[0] && <Item naam="CoverBar"><CoverBar entity={gordijnen[0]} /></Item>}
        </div>
      </Section>

      <Section title="Widgets (WidgetGrid)">
        <WidgetGrid>
          <WeatherWidget />
          {thermo && <ThermoRingWidget entity={thermo} />}
          <QuickToggles entities={lampen} />
          {gordijnen.length > 0 && <CoverWidget entities={gordijnen} />}
          {watt && <EnergyWidget entity={watt} title="Verbruik" />}
          <RoomTemperatures />
          <WeatherTile />
          {watt && <EnergyWidget entity={watt} vandaag={kwh} />}
          <SceneGrid />
          <LightsOnTile />
        </WidgetGrid>
      </Section>

      <Section title="Bedieningspaneel (ControlGrid)">
        <ControlGrid>
          {thermo && <ControlCell size="2x2"><ThermostatTile entity={thermo} /></ControlCell>}
          {lampen.filter(kanDimmen).slice(0, 2).map((l) => (
            <ControlCell key={l.entity_id} size="1x2"><LightPill entity={l} /></ControlCell>
          ))}
          {media && <ControlCell size="4x1"><MiniPlayer entity={media} /></ControlCell>}
          {schakelaars.slice(0, 4).map((e) => (
            <ControlCell key={e.entity_id} size="1x1"><RoundToggle entity={e} size={58} /></ControlCell>
          ))}
          {gordijnen[0] && <ControlCell size="4x1"><CoverBar entity={gordijnen[0]} /></ControlCell>}
        </ControlGrid>
      </Section>

      <Section title="Lijsten">
        <Item naam="SearchField" breed><SearchField value={zoek} onChange={setZoek} placeholder="Zoek apparaat of ruimte" /></Item>
        <Item naam="EntityRow (tik op een lamp of gordijn)" breed>
          <Glass className="entity-rows">
            {[dimbaar, entiteiten(hass, "switch")[0], thermo, gordijnen[0], media].filter(Boolean).map((e) => (
              <EntityRow key={e.entity_id} entity={e} />
            ))}
          </Glass>
        </Item>
        <Item naam="ListGroup" breed>
          <ListGroup rows={[{ icon: Thermometer, tone: "orange", label: "Met schakelaar", value: <Switch checked={schakel} onChange={setSchakel} label="Voorbeeld" /> }, { icon: Drop, tone: "blue", label: "Met pijl", onClick: () => {} }]} />
        </Item>
        <Item naam="SortableList (sleep aan het greepje)" breed>
          <SortableList items={lijst} onReorder={(ids) => setLijst(ids.map((id) => lijst.find((x) => x.id === id)))} renderRow={(x) => <span className="list-row-label">{x.label}</span>} />
        </Item>
      </Section>

      <Section title="Navigatie">
        <Item naam="TabBar (zwevende tabbalk, nu niet in gebruik)" breed>
          <div className="gallery-tabbar"><TabBar tabs={TABS} active={tab} onSelect={(t) => setTab(t.id)} /></div>
        </Item>
        <Item naam="GlassButton · SidebarButton (alleen op een smal scherm)" breed>
          <div className="chip-row"><GlassButton icon={CaretLeft} label="Terug" onClick={() => {}} /><SidebarButton /></div>
        </Item>
      </Section>

      <Section title="Scènes">
        <div className="gallery-grid">
          {scenes(hass).slice(0, 2).map((s, i) => (
            <Item key={s.entity_id} naam={`SceneButton${i ? ' size="compact"' : ""}`}>
              <SceneButton scene={s} size={i ? "compact" : "normal"} tint={i ? "pink" : "indigo"} />
            </Item>
          ))}
        </div>
      </Section>

      <Section title="Bediening (controls)">
        <div className="gallery-grid">
          <Item naam="LevelSlider"><LevelSlider value={niveau} onChange={setNiveau} label="Voorbeeld" className="gallery-slider" /></Item>
          {dimbaar && kanKleurtemp(dimbaar) && <Item naam="KelvinSlider"><KelvinSlider entity={dimbaar} /></Item>}
          <Item naam="Switch"><Switch checked={schakel} onChange={setSchakel} label="Voorbeeld" /></Item>
          <Item naam="Stepper"><Stepper value={stap} onChange={setStap} format={(v) => `${String(v).replace(".", ",")}°`} /></Item>
          <Item naam="Segmented"><Segmented label="Voorbeeld" value={seg} onChange={setSeg} options={[{ value: "a", label: "Een" }, { value: "b", label: "Twee" }, { value: "c", label: "Drie" }]} /></Item>
          <Item naam="Select"><Select label="Voorbeeld" value={keuze} onChange={setKeuze} options={[{ value: null, label: "Automatisch" }, { value: "x", label: "Iets anders" }]} /></Item>
          <Item naam="Ring"><Ring value={0.62} tone="green"><strong>62</strong></Ring></Item>
          <Item naam="Sparkline"><Sparkline points={punten} /></Item>
          {schakelaars[0] && <Item naam="RoundToggle"><RoundToggle entity={schakelaars[0]} /></Item>}
          <Item naam="ThermostatDial"><ThermostatDial value={stap} current={20.1} min={7} max={30} step={0.5} tone="orange" size={200} sublabel="Verwarmt" onChange={setStap} /></Item>
        </div>
      </Section>
      <p className="gallery-foot">{lijstRuimtes.length} ruimtes · {lampen.filter(isAan).length} lampen aan</p>
    </Page>
  );
}
