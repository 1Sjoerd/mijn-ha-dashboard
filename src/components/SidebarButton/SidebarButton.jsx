import { SidebarSimple } from "@phosphor-icons/react";
import GlassButton from "../GlassButton/GlassButton.jsx";
import { useHass, useOpenSidebar } from "../../hass/HassContext.jsx";

// Opent de zijbalk van Home Assistant. Alleen nodig op een smal scherm
// (op een breed scherm staat de zijbalk er al).
export default function SidebarButton() {
  const { narrow } = useHass();
  const openSidebar = useOpenSidebar();
  if (!narrow) return null;
  return <GlassButton icon={SidebarSimple} label="Menu van Home Assistant" onClick={openSidebar} />;
}
