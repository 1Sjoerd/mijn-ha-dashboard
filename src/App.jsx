import { useEffect, useLayoutEffect } from "react";
import { IconContext } from "@phosphor-icons/react";
import { useGoBack, useRoute } from "./hass/navigation.js";
import HomePage from "./pages/HomePage.jsx";
import RoomsPage from "./pages/RoomsPage.jsx";
import RoomPage from "./pages/RoomPage.jsx";
import ClimatePage from "./pages/ClimatePage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import SettingsRoomPage from "./pages/SettingsRoomPage.jsx";
import SettingsDevicesPage from "./pages/SettingsDevicesPage.jsx";
import SettingsDevicePage from "./pages/SettingsDevicePage.jsx";
import SettingsPartsPage from "./pages/SettingsPartsPage.jsx";
import SettingsPartPage from "./pages/SettingsPartPage.jsx";
import Gallery from "./dev/Gallery.jsx";
import PageStack from "./components/PageStack/PageStack.jsx";
import { useHass } from "./hass/HassContext.jsx";
import { useInstellingen, useInstellingenSync } from "./settings/store.js";
import css from "./styles/index.js";
import { startRanden, stopRanden, zetOpHome } from "./hass/randen.js";

// Kiest de pagina op basis van het adres, bijv. /thuis/instellingen.
// Er is geen tabbalk: de startpagina (carrousel) is het dashboard. Beheerders komen via de
// knop rechtsboven bij de instellingen. De pagina's Ruimtes en Klimaat zijn alleen nog via
// hun adres te openen (/thuis/ruimtes, /thuis/klimaat).
function instellingen([, tweede, ruimte, vierde, vijfde]) {
  if (tweede !== "ruimte" || !ruimte) return <SettingsPage />;
  switch (vierde) {
    case "apparaten": // instellingen/ruimte/woonkamer/apparaten
      return <SettingsDevicesPage areaId={ruimte} />;
    case "apparaat": // instellingen/ruimte/woonkamer/apparaat/light.plafond
      return <SettingsDevicePage areaId={ruimte} entityId={vijfde} />;
    case "onderdelen": // instellingen/ruimte/woonkamer/onderdelen
      return <SettingsPartsPage areaId={ruimte} />;
    case "onderdeel": // instellingen/ruimte/woonkamer/onderdeel/o1ab2
      return <SettingsPartPage areaId={ruimte} partId={vijfde} />;
    default:
      return <SettingsRoomPage areaId={ruimte} />;
  }
}

function kiesPagina(segments) {
  const [eerste, tweede] = segments;
  switch (eerste) {
    case "instellingen":
      return instellingen(segments);
    case "ruimtes":
      return tweede ? <RoomPage areaId={tweede} /> : <RoomsPage />;
    case "klimaat":
      return <ClimatePage />;
    case "componenten":
      // Galerij met alle bouwstenen: alleen in de testmodus (valt weg uit de gebouwde versie).
      return import.meta.env.DEV ? <Gallery /> : <HomePage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  const { hass } = useHass();
  const { segments } = useRoute();
  const goBack = useGoBack();
  // Instellingen uit Home Assistant laden en bij elke wijziging opnieuw tekenen.
  useInstellingenSync(hass);
  const { bekend } = useInstellingen();

  // Achtergrondkleur van Home Assistant zelf laten aansluiten op het dashboard (zie hass/randen.js).
  useLayoutEffect(() => {
    startRanden();
    return stopRanden;
  }, []);
  useEffect(() => zetOpHome(segments.length === 0), [segments.length]);

  return (
    <IconContext.Provider value={{ size: 24, weight: "regular" }}>
      <style>{css}</style>
      <div className="app" lang="nl">
        <div className="wallpaper" aria-hidden />
        {/* Heel even niets tonen tot de instellingen er zijn, anders verspringt de volgorde. */}
        {bekend && (
          <PageStack
            pageKey={segments.join("/")}
            depth={segments.length}
            onBack={(vorige) => goBack("/" + vorige)}
          >
            {kiesPagina(segments)}
          </PageStack>
        )}
      </div>
    </IconContext.Provider>
  );
}
