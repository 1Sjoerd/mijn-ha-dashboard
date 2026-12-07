import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { HassProvider } from "./hass/HassContext.jsx";
import { stopRanden } from "./hass/randen.js";

// Home Assistant maakt dit element aan en zet vier eigenschappen:
// hass (de complete staat van je huis), narrow, route en panel.
// Bij elke wijziging wordt de eigenschap opnieuw gezet; dan tekenen we opnieuw.
class MijnDashboard extends HTMLElement {
  constructor() {
    super();
    // Eigen afgeschermd vak (shadow DOM): jouw CSS en die van Home Assistant
    // beïnvloeden elkaar niet.
    this._shadow = this.attachShadow({ mode: "open" });

    // Home Assistant maakt het element soms al aan (en zet hass, route enz.) voordat dit script
    // helemaal geladen is. Die waarden staan dan als losse eigenschap op het element en zouden
    // onze setters hieronder verbergen: dan bleef de pagina leeg tot je wegging en terugkwam.
    // Daarom nemen we ze hier over (zo hoort een web component dat te doen).
    for (const naam of ["hass", "narrow", "route", "panel"]) {
      if (Object.prototype.hasOwnProperty.call(this, naam)) {
        const waarde = this[naam];
        delete this[naam];
        this[naam] = waarde;
      }
    }
  }

  set hass(v) { this._hass = v; this._render(); }
  get hass() { return this._hass; }
  set narrow(v) { this._narrow = v; this._render(); }
  get narrow() { return this._narrow; }
  set route(v) { this._route = v; this._render(); }
  get route() { return this._route; }
  set panel(v) { this._panel = v; this._render(); }
  get panel() { return this._panel; }

  connectedCallback() {
    // Het paneel vult het hele vak van Home Assistant. Het tussenliggende element van HA
    // (ha-panel-custom) heeft zelf geen hoogte; die geven we hem hier.
    this.style.display = "block";
    this.style.height = "100%";
    const ouder = this.parentElement;
    if (ouder?.localName === "ha-panel-custom") {
      ouder.style.display = "block";
      ouder.style.height = "100%";
    }
    if (!this._root) this._root = createRoot(this._shadow);
    this._render();
  }

  // Home Assistant haalt de pagina weg als je naar een ander scherm gaat:
  // dan ruimen we React op, anders blijft alles op de achtergrond doorlopen.
  disconnectedCallback() {
    this._root?.unmount();
    stopRanden(); // achtergrond en themakleur van Home Assistant terugzetten
    this._root = null;
  }

  _render() {
    if (!this._root || !this._hass) return;
    this._root.render(
      <HassProvider
        value={{ hass: this._hass, narrow: this._narrow, route: this._route, panel: this._panel, element: this }}
      >
        <App />
      </HassProvider>
    );
  }
}

if (!customElements.get("mijn-dashboard")) {
  customElements.define("mijn-dashboard", MijnDashboard);
}
