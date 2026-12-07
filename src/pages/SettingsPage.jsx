import { useEffect, useState } from "react";
import {
  ArrowCounterClockwise, CaretLeft, CaretRight, CloudSun, Drop, Gear, House, Info, Lightbulb, Plus, Rows, Sparkle,
  SquaresFour, Thermometer, Trash, UserCircle, Users, Warning,
} from "@phosphor-icons/react";
import Page from "../components/Page/Page.jsx";
import Section from "../components/Section/Section.jsx";
import ListGroup from "../components/ListGroup/ListGroup.jsx";
import Glass from "../components/Glass/Glass.jsx";
import GlassButton from "../components/GlassButton/GlassButton.jsx";
import SortableList from "../components/SortableList/SortableList.jsx";
import Switch from "../components/controls/Switch/Switch.jsx";
import Select from "../components/controls/Select/Select.jsx";
import { useHass } from "../hass/HassContext.jsx";
import { navigateTo, useGoBack, useNavigate } from "../hass/navigation.js";
import { entiteiten, naam, plekInCarrousel, ruimtes } from "../hass/selectors.js";
import { kamerKleur, ruimteIcoon } from "../icons/index.js";
import { BLOKKEN } from "../settings/standaard.js";
import { bewaar, herstel, useInstellingen } from "../settings/store.js";
import { nieuweRuimte } from "../settings/indeling.js";
import { isStartpagina, zetStartpagina } from "../settings/startpagina.js";

const BLOK_ICONEN = { thermostaat: Thermometer, scenes: Sparkle, apparaten: Lightbulb, gordijnen: Rows, onderdelen: SquaresFour };
const BLOK_TINTEN = { thermostaat: "orange", scenes: "purple", apparaten: "yellow", gordijnen: "teal", onderdelen: "indigo" };

// Zet een id wel of niet in een lijst.
export const metOfZonder = (lijst, id, erin) =>
  erin ? [...new Set([...lijst, id])] : lijst.filter((x) => x !== id);

// Rode knop onderaan (verwijderen, herstellen): eerst een tweede tik ter bevestiging, die na 3 s vervalt.
export function GevaarKnop({ icon = Trash, label, nogmaals, onClick }) {
  const [zeker, setZeker] = useState(false);
  useEffect(() => {
    if (!zeker) return;
    const t = setTimeout(() => setZeker(false), 3000);
    return () => clearTimeout(t);
  }, [zeker]);
  return (
    <Glass className="list-group">
      <button
        type="button"
        className="list-row settings-danger"
        onClick={() => {
          if (nogmaals && !zeker) return setZeker(true);
          setZeker(false);
          onClick();
        }}
      >
        <RijIcoon icon={icon} tone="red" />
        <span className="list-row-label">{zeker ? nogmaals : label}</span>
      </button>
    </Glass>
  );
}

// Rond icoontje-vakje zoals in de Instellingen-app.
export const RijIcoon = ({ icon: Icon, tone }) => (
  <span className="list-row-icon" style={{ background: `var(--${tone})` }}>
    <Icon size={18} weight="fill" />
  </span>
);

// Met welke pagina Home Assistant opent: dit dashboard of Home. "Voor iedereen" alleen voor beheerders.
function Startpagina() {
  const { hass, panel } = useHass();
  const pad = panel?.url_path ?? "thuis";
  // De nieuwe stand meteen tonen, tot Home Assistant hem bevestigt (anders springt de schakelaar even terug).
  const [bezig, setBezig] = useState({});
  const echt = { mij: isStartpagina(hass, pad, false), iedereen: isStartpagina(hass, pad, true) };
  useEffect(() => {
    setBezig((b) => {
      const over = Object.fromEntries(Object.entries(b).filter(([k, v]) => v !== echt[k]));
      return Object.keys(over).length === Object.keys(b).length ? b : over;
    });
  }, [echt.mij, echt.iedereen]);
  const rij = (voorIedereen, icon, tone, label) => {
    const sleutel = voorIedereen ? "iedereen" : "mij";
    const getoond = bezig[sleutel] ?? echt[sleutel];
    return {
      icon, tone, label,
      value: (
        <Switch
          checked={getoond}
          label={`Startpagina ${label.toLowerCase()}`}
          onChange={(aan) => {
            setBezig((b) => ({ ...b, [sleutel]: aan }));
            zetStartpagina(hass, pad, voorIedereen, aan)
              .catch((err) => {
                console.error("Startpagina instellen mislukt", err);
                setBezig(({ [sleutel]: _weg, ...b }) => b);
              });
          }}
        />
      ),
    };
  };
  const admin = hass.user?.is_admin === true;
  return (
    <Section
      title="Startpagina"
      note={
        admin
          ? "Home Assistant opent dan met dit dashboard in plaats van Home, ook in de app op je telefoon. Wie in Profiel zelf een startpagina koos, houdt die."
          : "Home Assistant opent dan met dit dashboard in plaats van Home, ook in de app op je telefoon."
      }
    >
      <ListGroup
        rows={[
          rij(false, House, "blue", "Voor mij"),
          ...(admin ? [rij(true, Users, "orange", "Voor iedereen")] : []),
        ]}
      />
    </Section>
  );
}

// het tandwiel rechtsboven (Instellingen). Alleen voor beheerders; geldt voor iedereen in huis.
export default function SettingsPage() {
  const { hass } = useHass();
  const navigate = useNavigate();
  const { waarden, status, fout } = useInstellingen();
  const terugNaar = useGoBack("/");
  const terug = <GlassButton icon={CaretLeft} label="Terug" onClick={terugNaar} />;

  if (hass.user?.is_admin !== true) {
    return (
      <Page title="Instellingen" leading={terug}>
        <Startpagina />
        <Section note="Alleen beheerders van Home Assistant kunnen de overige instellingen van Woning wijzigen." />
      </Page>
    );
  }

  const c = waarden.carrousel;
  const zet = (wijzig) => bewaar(hass, wijzig);
  const kanNiet = status === "laden" || status === "te-oud";

  const alleRuimtes = ruimtes(hass, { ookVerborgen: true });
  const weerOpties = [
    { value: null, label: "Automatisch" },
    ...entiteiten(hass, "weather").map((e) => ({ value: e.entity_id, label: naam(e) })),
  ];
  const tempSensoren = entiteiten(hass, "sensor").filter((e) => e.attributes.device_class === "temperature");
  const buitenOpties = [
    { value: null, label: "Geen" },
    ...tempSensoren.map((e) => ({ value: e.entity_id, label: naam(e) })),
  ];

  return (
    <Page title="Instellingen" subtitle="Geldt voor iedereen in huis" leading={terug} className="settings">
      {status === "te-oud" && (
        <Glass className="settings-banner">
          <Warning size={22} weight="fill" color="var(--orange)" />
          <p>
            Je Home Assistant is ouder dan versie 2025.12 en kan deze instellingen nog niet bewaren. Werk Home
            Assistant bij; tot die tijd gelden de startwaarden.
          </p>
        </Glass>
      )}
      {status === "fout" && (
        <Glass className="settings-banner">
          <Warning size={22} weight="fill" color="var(--red)" />
          <p>Opslaan of laden is mislukt ({fout}). Probeer het nog eens.</p>
        </Glass>
      )}

      <fieldset className="settings-body" disabled={kanNiet}>
        <Section
          title="Ruimtes"
          note="Sleep aan het greepje om de volgorde te wijzigen. Tik op een ruimte voor de naam, de apparaten en extra onderdelen."
        >
          <SortableList
            items={alleRuimtes.map((r) => ({ id: r.id, label: r.naam, ruimte: r }))}
            onReorder={(ids) => zet((w) => ({ ...w, ruimteVolgorde: ids }))}
            onSelect={(item) => navigate(`/instellingen/ruimte/${item.id}`)}
            renderRow={({ ruimte }) => {
              const verborgen = waarden.verborgenRuimtes.includes(ruimte.id);
              return (
                <>
                  <RijIcoon icon={ruimteIcoon(ruimte)} tone={verborgen ? "gray" : kamerKleur(ruimte, plekInCarrousel(hass, ruimte.id))} />
                  <span className={`list-row-label ${verborgen ? "is-dim" : ""}`}>{ruimte.naam}</span>
                  {verborgen && <span className="list-row-value">Verborgen</span>}
                  <CaretRight size={14} weight="bold" className="list-row-chevron" />
                </>
              );
            }}
          />
          <ListGroup
            rows={[
              {
                icon: Plus, tone: "green", label: "Ruimte toevoegen",
                onClick: () => navigate(`/instellingen/ruimte/${nieuweRuimte(hass)}`),
              },
            ]}
          />
        </Section>

        <Section title="Op de ruimtekaarten" note="Per ruimte uit te zetten via de ruimte hierboven.">
          <ListGroup
            rows={[
              {
                icon: Thermometer, tone: "orange", label: "Temperatuur",
                value: (
                  <Switch
                    checked={c.temperatuur}
                    label="Temperatuur op de kaarten"
                    onChange={(aan) => zet((w) => ({ ...w, carrousel: { ...w.carrousel, temperatuur: aan } }))}
                  />
                ),
              },
              {
                icon: Drop, tone: "teal", label: "Luchtvochtigheid",
                value: (
                  <Switch
                    checked={c.vochtigheid}
                    label="Luchtvochtigheid op de kaarten"
                    onChange={(aan) => zet((w) => ({ ...w, carrousel: { ...w.carrousel, vochtigheid: aan } }))}
                  />
                ),
              },
            ]}
          />
        </Section>

        <Section title="Onder de ruimtekaarten" note="Sleep om de volgorde te wijzigen; zet een blok uit om het te verbergen.">
          <SortableList
            items={c.blokken.map((id) => ({ id, label: BLOKKEN[id] }))}
            onReorder={(ids) => zet((w) => ({ ...w, carrousel: { ...w.carrousel, blokken: ids } }))}
            renderRow={({ id, label }) => {
              const aan = !c.verborgenBlokken.includes(id);
              return (
                <>
                  <RijIcoon icon={BLOK_ICONEN[id]} tone={aan ? BLOK_TINTEN[id] : "gray"} />
                  <span className={`list-row-label ${aan ? "" : "is-dim"}`}>{label}</span>
                  <Switch
                    checked={aan}
                    label={`${label} tonen`}
                    onChange={(v) =>
                      zet((w) => ({
                        ...w,
                        carrousel: { ...w.carrousel, verborgenBlokken: metOfZonder(w.carrousel.verborgenBlokken, id, !v) },
                      }))
                    }
                  />
                </>
              );
            }}
          />
        </Section>

        <Section
          title="Gegevens"
          note="De buitensensor telt niet mee bij de binnentemperaturen op het Klimaat-tabblad."
        >
          <ListGroup
            rows={[
              {
                icon: CloudSun, tone: "blue", label: "Weer",
                value: (
                  <Select label="Weer" value={waarden.weer} options={weerOpties}
                    onChange={(v) => zet((w) => ({ ...w, weer: v }))} />
                ),
              },
              {
                icon: Thermometer, tone: "indigo", label: "Buitentemperatuur",
                value: (
                  <Select label="Buitentemperatuur" value={waarden.buitenTemperatuur} options={buitenOpties}
                    onChange={(v) => zet((w) => ({ ...w, buitenTemperatuur: v }))} />
                ),
              },
            ]}
          />
        </Section>

        <Section note="Wijzigingen worden meteen in Home Assistant bewaard en verschijnen direct op alle telefoons en tablets.">
          <GevaarKnop
            icon={ArrowCounterClockwise}
            label="Startwaarden herstellen"
            nogmaals="Tik nogmaals om alles te herstellen"
            onClick={() => herstel(hass)}
          />
        </Section>
      </fieldset>

      <Startpagina />

      <Section title="Home Assistant">
        <ListGroup
          rows={[
            { icon: Gear, tone: "gray", label: "Instellingen van Home Assistant", onClick: () => navigateTo("/config") },
            { icon: UserCircle, tone: "orange", label: "Profiel", onClick: () => navigateTo("/profile") },
            { icon: Info, tone: "green", label: "Versie van dit dashboard", value: "0.3" },
          ]}
        />
      </Section>
    </Page>
  );
}
