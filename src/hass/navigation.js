import { useHass } from "./HassContext.jsx";

// Home Assistant geeft het panel een `route`, bijv. { prefix: "/thuis", path: "/ruimtes/keuken" }.
// Door zo te navigeren werken de terugknop en directe links ook.

export function useRoute() {
  const { route } = useHass();
  const path = route?.path ?? "";
  return {
    prefix: route?.prefix ?? "",
    path,
    segments: path.split("/").filter(Boolean).map(decodeURIComponent),
  };
}

// Navigeer binnen het dashboard: navigate("/ruimtes/keuken").
export function useNavigate() {
  const { prefix } = useRoute();
  return (subpad, opties) => navigateTo(prefix + subpad, opties);
}

// Navigeer naar een willekeurige pagina van Home Assistant: navigateTo("/config").
// Stappen binnen het dashboard krijgen een merkje in de geschiedenis, zodat "terug" weet
// of de vorige pagina ook van ons is.
export function navigateTo(pad, { replace = false } = {}) {
  const url = pad || "/";
  if (replace) history.replaceState(history.state, "", url);
  else history.pushState({ mijnDashboard: true }, "", url);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace } }));
}

// Terug, zoals de terugknop in iOS: één stap terug in de geschiedenis als we hier zelf
// naartoe zijn gegaan, anders (bijv. na een directe link) naar de bovenliggende pagina.
// bovenliggend mag ook bij het aanroepen worden meegegeven: goBack("/instellingen").
export function useGoBack(bovenliggend = "") {
  const navigate = useNavigate();
  return (naar = bovenliggend) => {
    if (history.state?.mijnDashboard) history.back();
    else navigate(typeof naar === "string" ? naar : bovenliggend, { replace: true });
  };
}
