import { Fragment, useEffect, useRef, useState } from "react";
import { Flame, GearSix } from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Glass from "../components/Glass/Glass.jsx";
import Section from "../components/Section/Section.jsx";
import LightCard from "../components/LightCard/LightCard.jsx";
import SceneButton from "../components/SceneButton/SceneButton.jsx";
import ThermostatCard from "../components/ThermostatCard/ThermostatCard.jsx";
import RoundToggle from "../components/controls/RoundToggle/RoundToggle.jsx";
import CoverBar from "../components/CoverBar/CoverBar.jsx";
import Switch from "../components/controls/Switch/Switch.jsx";
import SidebarButton from "../components/SidebarButton/SidebarButton.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import { WidgetGrid } from "../components/Widget/Widget.jsx";
import { toonOnderdelen } from "../onderdelen/catalogus.jsx";
import { useNavigate } from "../hass/navigation.js";
import { useHass } from "../hass/HassContext.jsx";
import { useNu, groetVoor } from "../hass/useNu.js";
import {
  WEER_TEKST, getalNL, graden, isAan, isLamp, korteNaam, procent, ruimtes, scenesVoorRuimte, voornaam, weer,
} from "../hass/selectors.js";
import { toggle } from "../hass/actions.js";
import { kamerKleur, ruimteIcoon, weerIcoon } from "../icons/index.js";
import { useInstellingen } from "../settings/store.js";
import { zetHomeKleur } from "../hass/randen.js";

const TINTEN = ["orange", "blue", "purple", "teal", "pink", "green", "indigo"];
const MAX_OP_KAART = 4;
// "In de woonkamer", maar "In het kantoor".
const HET_WOORDEN = /^(kantoor|toilet|washok|balkon|terras|atelier|portaal|souterrain|zolderkamertje)$/i;
const kopVoor = (r) =>
  r.id === "overig" ? "Overige apparaten" : `In ${HET_WOORDEN.test(r.naam) ? "het" : "de"} ${r.naam.toLowerCase()}`;


// Woning (startpagina) — Carrousel: grote ruimtekaarten om doorheen te vegen (max. 4 knoppen per kaart),
// met daaronder alles van de gekozen ruimte: thermostaat, apparaten, gordijnen en scènes
// (volgorde en zichtbaarheid in te stellen via het tandwiel rechtsboven (Instellingen)).
export default function HomePage() {
  const { hass } = useHass();
  const navigate = useNavigate();
  // Alleen beheerders zien de knoppen linksboven (menu van Home Assistant) en rechtsboven (instellingen).
  const beheerder = hass.user?.is_admin === true;
  const nu = useNu();
  // Zelfde lijst als plekInCarrousel() in selectors.js (voor de kleur in Instellingen).
  const lijst = ruimtes(hass).filter((r) => r.vast || r.apparaten.length || r.klimaat);
  const [actief, setActief] = useState(0);
  const rail = useRef(null);
  const ruimte = lijst[Math.min(actief, lijst.length - 1)];
  const w = weer(hass);
  const WeerIcon = w && weerIcoon(w.state);
  const c = useInstellingen().waarden.carrousel;

  // Welke kamer gekozen is:
  // - tikken op een kaart of bolletje kiest die kamer (ook op een breed scherm);
  // - op een telefoon (één kaart tegelijk in beeld) is de kaart die vooraan staat de gekozen kamer.
  //   Elke kaart heeft een vaste plek waar hij "vooraan" staat: links uitgelijnd met de inhoud, en voor
  //   de laatste kaart(en) zo ver als de carrousel kan. Na het vegen schuift de carrousel altijd netjes
  //   naar zo'n plek, en die kaart wordt dan gekozen.
  // Op een breed scherm staan meerdere kaarten naast elkaar en kies je door te tikken.
  const rustTimer = useRef();

  const eenKaartInBeeld = (el) => {
    const kaart = el.children[0];
    return kaart && el.clientWidth < kaart.offsetWidth * 1.6;
  };

  // Scrollpositie waarbij kaart i vooraan staat.
  const plekVan = (el, i) => {
    const binnenrand = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const max = el.scrollWidth - el.clientWidth;
    return Math.max(0, Math.min(el.children[i].offsetLeft - binnenrand, max));
  };

  const kaartVooraan = (el) => {
    let beste = 0;
    let afstand = Infinity;
    [...el.children].forEach((_, i) => {
      const d = Math.abs(plekVan(el, i) - el.scrollLeft);
      if (d < afstand) {
        afstand = d;
        beste = i;
      }
    });
    return beste;
  };

  const kies = (i) => {
    setActief(i);
    const el = rail.current;
    if (el?.children[i]) el.scrollTo({ left: plekVan(el, i), behavior: "smooth" });
  };

  const onScroll = (ev) => {
    const el = ev.currentTarget;
    if (!eenKaartInBeeld(el)) return;
    // Tijdens het vegen: de kaart die het dichtst bij zijn plek is, licht alvast op.
    setActief(kaartVooraan(el));
    // Zodra het scrollen stilvalt: precies op die plek uitkomen (als de browser dat niet al deed).
    clearTimeout(rustTimer.current);
    rustTimer.current = setTimeout(() => {
      const i = kaartVooraan(el);
      setActief(i);
      if (Math.abs(plekVan(el, i) - el.scrollLeft) > 2) el.scrollTo({ left: plekVan(el, i), behavior: "smooth" });
    }, 140);
  };

  useEffect(() => () => clearTimeout(rustTimer.current), []);

  const hero = (
    <header className="home-hero">
      <h1>
        {groetVoor(nu)},<br />
        <span>{voornaam(hass)}</span>
      </h1>
      {w && (
        <p>
          <WeerIcon size={20} weight="fill" /> {getalNL(w.attributes.temperature, 0)}° · {WEER_TEKST[w.state]}
        </p>
      )}
    </header>
  );

  const scenesHier = ruimte ? scenesVoorRuimte(hass, ruimte.id) : [];

  // De blokken onder de carrousel.
  const blokken = ruimte && {
    thermostaat: () => ruimte.klimaat && <ThermostatCard entity={ruimte.klimaat} name="Thermostaat" />,

    apparaten: () =>
      ruimte.apparaten.map((e) =>
        isLamp(e) ? (
          // Lamp: dimbalk, en als hij aan is ook warm ↔ koel wit (zoals de tegels in het HA-dashboard).
          <LightCard key={e.entity_id} entity={e} name={korteNaam(e, ruimte.naam)} />
        ) : (
          <Glass key={e.entity_id} className="home-row">
            <span>{korteNaam(e, ruimte.naam)}</span>
            <Switch checked={isAan(e)} label={korteNaam(e, ruimte.naam)} onChange={() => toggle(hass, e)} />
          </Glass>
        )
      ),

    gordijnen: () =>
      ruimte.gordijnen.map((g) => <CoverBar key={g.entity_id} entity={g} name={korteNaam(g, ruimte.naam)} />),

    scenes: () =>
      scenesHier.length > 0 && (
        <div className="home-block">
          <h3 className="home-subtitle">Scènes</h3>
          <div className="home-scenes">
            {scenesHier.map((s, i) => (
              <SceneButton key={s.entity_id} scene={s} size="compact" tint={TINTEN[(i + 2) % TINTEN.length]} />
            ))}
          </div>
        </div>
      ),

    // Extra onderdelen (Instellingen › ruimte › Onderdeel toevoegen). Widgets na elkaar gaan in één raster.
    onderdelen: () =>
      toonOnderdelen(hass, ruimte.onderdelen ?? []).map((groep) =>
        groep.widgets ? (
          <WidgetGrid key={groep.items[0].id}>
            {groep.items.map(({ id, inhoud }) => <Fragment key={id}>{inhoud}</Fragment>)}
          </WidgetGrid>
        ) : (
          <Fragment key={groep.items[0].id}>{groep.items[0].inhoud}</Fragment>
        )
      ),
  };

  // Kleur van de gekozen kaart; de achtergrond van de pagina kleurt mee.
  const gekozen = Math.min(actief, lijst.length - 1);
  const sfeer = gekozen >= 0 ? `var(--${kamerKleur(lijst[gekozen], gekozen)})` : "var(--blue)";

  // Blokken met inhoud (lege lijsten tellen niet mee).
  const zichtbareBlokken = ruimte
    ? c.blokken
        .filter((blok) => !c.verborgenBlokken.includes(blok))
        .map((blok) => ({ blok, inhoud: blokken[blok]?.() }))
        .filter(({ inhoud }) => (Array.isArray(inhoud) ? inhoud.length > 0 : Boolean(inhoud)))
    : [];

  // Dezelfde kleur ook voor de randen van het scherm (stroken bij klok en thuisbalk in de iPhone-app).
  const wrap = useRef(null);
  useEffect(() => {
    if (wrap.current) zetHomeKleur(getComputedStyle(wrap.current).getPropertyValue("--sfeer").trim());
  }, [sfeer]);

  return (
    // --sfeer: kleur van de gekozen kamer, voor de achtergrond én de glazen onderdelen.
    <div className="home-wrap" ref={wrap} style={{ "--sfeer": sfeer }}>
      {/* Achtergrond in de kleur van de gekozen kamer (vloeit zacht over bij wisselen). */}
      <div className="home-sfeer" aria-hidden />
      <Page
        title="Woning"
        hero={hero}
        leading={beheerder && <SidebarButton />}
        trailing={beheerder && <GlassButton icon={GearSix} label="Instellingen" onClick={() => navigate("/instellingen")} />}
        className="home"
      >
        <div
          className="home-rail"
          ref={rail}
          onScroll={onScroll}
        >
          {lijst.map((r, i) => {
            const Icon = ruimteIcoon(r);
            const metTemp = c.temperatuur && !c.zonderTemperatuur.includes(r.id) && r.temperatuur;
            const metVocht = c.vochtigheid && !c.zonderVochtigheid.includes(r.id) && r.vochtigheid;
            const verwarmt = r.klimaat?.attributes.hvac_action === "heating";
            return (
              <Glass
                key={r.id}
                className={`home-card ${r.aan ? "has-on" : ""} ${i === actief ? "is-active" : ""}`}
                aria-current={i === actief ? "true" : undefined}
                style={{ "--tint": `var(--${kamerKleur(r, i)})` }}
                onClick={() => kies(i)}
              >
                <div className="home-card-top">
                  <span className="home-card-icon"><Icon size={26} weight="fill" /></span>
                  {metTemp && (
                    <span className="home-card-temp">
                      {verwarmt && <Flame size={18} weight="fill" className="home-flame" aria-label="Verwarmt" />}
                      {graden(r.temperatuur)}
                    </span>
                  )}
                </div>
                <h2>{r.naam}</h2>
                <p>
                  {r.apparaten.length ? (r.aan ? `${r.aan} van ${r.apparaten.length} aan` : "Alles uit") : "Geen apparaten"}
                  {metVocht && ` · ${procent(r.vochtigheid)} vocht`}
                </p>
                <div className="home-card-toggles">
                  {r.apparaten.slice(0, MAX_OP_KAART).map((e) => (
                    <RoundToggle key={e.entity_id} entity={e} name={korteNaam(e, r.naam)} size={50} />
                  ))}
                </div>
                {r.apparaten.length > MAX_OP_KAART && (
                  <span className="home-more">+{r.apparaten.length - MAX_OP_KAART} meer hieronder</span>
                )}
              </Glass>
            );
          })}
        </div>
        <div className="home-dots" role="tablist" aria-label="Ruimtes">
          {lijst.map((r, i) => (
            <button key={r.id} role="tab" aria-selected={i === actief} aria-label={r.naam} onClick={() => kies(i)} />
          ))}
        </div>

        {ruimte && (
          <Section title={kopVoor(ruimte)}>
            <div className="home-list">
              {zichtbareBlokken.length ? (
                zichtbareBlokken.map(({ blok, inhoud }) => <Fragment key={blok}>{inhoud}</Fragment>)
              ) : (
                <p className="home-leeg">Er staat nog niets in deze ruimte.</p>
              )}
            </div>
          </Section>
        )}
      </Page>
    </div>
  );
}
