import Page from "../components/Page/Page.jsx";
import RoomCard from "../components/RoomCard/RoomCard.jsx";
import SidebarButton from "../components/SidebarButton/SidebarButton.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { useNavigate } from "../hass/navigation.js";
import { ruimtes } from "../hass/selectors.js";

export default function RoomsPage() {
  const { hass } = useHass();
  const navigate = useNavigate();
  const lijst = ruimtes(hass);
  const aan = lijst.reduce((n, r) => n + r.aan, 0);

  return (
    <Page
      title="Ruimtes"
      subtitle={`${lijst.length} ruimtes · ${aan ? `${aan} apparaten aan` : "alles uit"}`}
      leading={<SidebarButton />}
    >
      <div className="grid-2">
        {lijst.map((r) => (
          <RoomCard key={r.id} ruimte={r} onClick={() => navigate(`/ruimtes/${r.id}`)} />
        ))}
      </div>
    </Page>
  );
}
