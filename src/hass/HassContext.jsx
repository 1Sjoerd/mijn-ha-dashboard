import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { controleer, getVersie, metGewenst, subscribe } from "./gewenst.js";

// Maakt hass, narrow, route en het element overal beschikbaar,
// zonder ze door elk component heen te hoeven geven.
// hass krijgt daarbij de standen die je net hebt gekozen maar die nog onderweg zijn (zie gewenst.js).
const HassContext = createContext(null);

export function HassProvider({ value, children }) {
  const echt = value.hass;
  const versie = useSyncExternalStore(subscribe, getVersie);
  useEffect(() => controleer(echt?.states), [echt?.states]);
  const hass = useMemo(() => metGewenst(echt), [echt, versie]);
  return <HassContext.Provider value={{ ...value, hass }}>{children}</HassContext.Provider>;
}

export function useHass() {
  return useContext(HassContext);
}

// Opent de zijbalk van Home Assistant (op een smal scherm).
export function useOpenSidebar() {
  const { element } = useHass();
  return () =>
    element.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
}
