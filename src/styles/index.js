// Verzamelt alle CSS tot één tekst. Die zetten we in het afgeschermde vak (shadow DOM).
// Nieuwe componenten met een eigen .css-bestand worden automatisch meegenomen.
//
// Volgorde telt: later geladen opmaak wint bij gelijke specificiteit. Daarom eerst de basis
// (Glass, Widget, de bediening in controls/), daarna de onderdelen die daarop voortbouwen.
import tokens from "./tokens.css?inline";
import base from "./base.css?inline";

const basis = import.meta.glob(
  ["../components/Glass/*.css", "../components/Widget/*.css", "../components/controls/**/*.css"],
  { query: "?inline", import: "default", eager: true }
);
const componenten = import.meta.glob(
  ["../components/**/*.css", "!../components/Glass/*.css", "!../components/Widget/*.css", "!../components/controls/**"],
  { query: "?inline", import: "default", eager: true }
);
const paginas = import.meta.glob("../pages/**/*.css", { query: "?inline", import: "default", eager: true });

// Opmaak van de galerij, alleen in de testmodus.
const dev = import.meta.env.DEV ? import.meta.glob("../dev/**/*.css", { query: "?inline", import: "default", eager: true }) : {};

export default [
  tokens,
  base,
  ...Object.values(basis),
  ...Object.values(componenten),
  ...Object.values(paginas),
  ...Object.values(dev),
].join("\n");
