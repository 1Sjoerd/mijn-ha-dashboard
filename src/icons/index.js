// Alle iconen komen uit Phosphor Icons (MIT-licentie, vrij te gebruiken): https://phosphoricons.com
// Elk icoon heeft meerdere diktes: "regular" voor uit/inactief, "fill" voor aan/actief (zoals iOS).
import {
  Bathtub,
  Bed,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  FilmSlate,
  ForkKnife,
  MusicNotes,
  MoonStars,
  Rows,
  Sun,
  SunHorizon,
  Sparkle,
  Television,
  Wind,
  CookingPot,
  Couch,
  Desk,
  Door,
  DotsThreeCircle,
  Fan,
  Garage,
  House,
  Lightbulb,
  Plant,
  Plug,
  SquaresFour,
  Thermometer,
  Armchair,
  Baby,
  Barbell,
  BookOpen,
  Car,
  GameController,
  Stairs,
  Toilet,
  TreeEvergreen,
  WashingMachine,
} from "@phosphor-icons/react";
import config from "../config.js";

// Tabbladen in de onderste balk.
export const TABS = [
  { id: "thuis", path: "", label: "Woning", icon: House },
  { id: "ruimtes", path: "/ruimtes", label: "Ruimtes", icon: SquaresFour },
  { id: "klimaat", path: "/klimaat", label: "Klimaat", icon: Thermometer },
  { id: "meer", path: "/meer", label: "Meer", icon: DotsThreeCircle },
];

export const DOMEIN_ICONEN = {
  light: Lightbulb,
  switch: Plug,
  fan: Fan,
  cover: Rows,
  media_player: MusicNotes,
  climate: Thermometer,
};

export const WEER_ICONEN = {
  "clear-night": MoonStars,
  cloudy: Cloud,
  fog: CloudFog,
  hail: CloudSnow,
  lightning: CloudLightning,
  "lightning-rainy": CloudLightning,
  partlycloudy: CloudSun,
  pouring: CloudRain,
  rainy: CloudRain,
  snowy: CloudSnow,
  "snowy-rainy": CloudSnow,
  sunny: Sun,
  windy: Wind,
  "windy-variant": Wind,
};
export const weerIcoon = (toestand, nacht = false) =>
  toestand === "partlycloudy" && nacht ? CloudMoon : WEER_ICONEN[toestand] ?? CloudSun;

// Icoon per scène, op basis van de naam.
const SCENE_TREFWOORDEN = [
  [/ochtend|morgen|wakker/i, SunHorizon],
  [/film|tv|kijk/i, FilmSlate],
  [/diner|eten/i, ForkKnife],
  [/slaap|slapen|nacht|bed/i, MoonStars],
  [/muziek|feest/i, MusicNotes],
  [/tv/i, Television],
  [/focus|werk|concentr/i, Desk],
  [/ontspan|relax|bad/i, Bathtub],
];
export const sceneIcoon = (naam) => SCENE_TREFWOORDEN.find(([re]) => re.test(naam))?.[1] ?? Sparkle;

const RUIMTE_TREFWOORDEN = [
  [/woon|living|zit/i, Couch],
  [/keuken|kitchen/i, CookingPot],
  [/slaap|bed/i, Bed],
  [/bad|douche|bath|toilet/i, Bathtub],
  [/tuin|garden|balkon|terras/i, Plant],
  [/kantoor|werk|office|studeer/i, Desk],
  [/hal|gang|entree|overloop/i, Door],
  [/garage|schuur/i, Garage],
];

// Iconen om uit te kiezen bij een ruimte (Instellingen › ruimte). Het id wordt bewaard.
export const RUIMTE_ICONEN = [
  { id: "bank", label: "Bank", icon: Couch },
  { id: "stoel", label: "Stoel", icon: Armchair },
  { id: "tv", label: "Tv", icon: Television },
  { id: "keuken", label: "Keuken", icon: CookingPot },
  { id: "eten", label: "Eten", icon: ForkKnife },
  { id: "bed", label: "Bed", icon: Bed },
  { id: "baby", label: "Baby", icon: Baby },
  { id: "bad", label: "Bad", icon: Bathtub },
  { id: "toilet", label: "Toilet", icon: Toilet },
  { id: "was", label: "Wasmachine", icon: WashingMachine },
  { id: "bureau", label: "Bureau", icon: Desk },
  { id: "boek", label: "Boeken", icon: BookOpen },
  { id: "spel", label: "Spelletjes", icon: GameController },
  { id: "sport", label: "Sport", icon: Barbell },
  { id: "deur", label: "Deur", icon: Door },
  { id: "trap", label: "Trap", icon: Stairs },
  { id: "garage", label: "Garage", icon: Garage },
  { id: "auto", label: "Auto", icon: Car },
  { id: "plant", label: "Plant", icon: Plant },
  { id: "tuin", label: "Tuin", icon: TreeEvergreen },
  { id: "huis", label: "Huis", icon: House },
  { id: "vakjes", label: "Overig", icon: SquaresFour },
];

// Kleuren van de kamers (namen uit tokens.css). Zonder eigen keuze krijgt een kamer de kleur
// die bij zijn plek in de carrousel hoort: de eerste oranje, de tweede blauw, enzovoort.
export const KAMER_KLEUREN = [
  { id: "orange", label: "Oranje" },
  { id: "blue", label: "Blauw" },
  { id: "purple", label: "Paars" },
  { id: "teal", label: "Turquoise" },
  { id: "pink", label: "Roze" },
  { id: "green", label: "Groen" },
  { id: "indigo", label: "Indigo" },
  { id: "red", label: "Rood" },
  { id: "yellow", label: "Geel" },
];
const AUTOMATISCH = ["orange", "blue", "purple", "teal", "pink", "green", "indigo"];

// Kleurnaam van een kamer: de gekozen kleur, anders die van zijn plek (index) in de lijst.
export const kamerKleur = (ruimte, index) =>
  KAMER_KLEUREN.some((k) => k.id === ruimte?.kleur) ? ruimte.kleur : AUTOMATISCH[index % AUTOMATISCH.length];

export function ruimteIcoon(ruimte) {
  const gekozen = RUIMTE_ICONEN.find((i) => i.id === ruimte.icoon);
  if (gekozen) return gekozen.icon;
  if (config.ruimteIconen?.[ruimte.id]) return config.ruimteIconen[ruimte.id];
  return RUIMTE_TREFWOORDEN.find(([re]) => re.test(ruimte.naam))?.[1] ?? SquaresFour;
}
