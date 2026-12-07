import { useRef } from "react";
import { useLiveValue } from "../../../hass/useLiveValue.js";

// Schuifregelaar zoals in het Bedieningspaneel van iOS.
// - Slepen verschuift de waarde ten opzichte van waar hij stond (zoals Apple), tikken zet hem direct.
// - Pas bij loslaten gaat de nieuwe waarde naar Home Assistant (onChange).
// mode: "fill" (gevuld vlak, voor helderheid) of "thumb" (bolletje, voor bijv. kleurtemperatuur).
// content(waarde): inhoud (icoon, naam, %) die automatisch van kleur wisselt waar de vulling begint.
// live: ook tijdens het slepen al waarden sturen (hooguit om de 250 ms), zodat een lamp meedimt met je vinger.
// marker: waar het apparaat nu echt is (bijv. een rolluik dat nog onderweg is); een dun streepje.
const LIVE_INTERVAL = 250;

export default function LevelSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  orientation = "horizontal",
  mode = "fill",
  label,
  format = (v) => `${Math.round(v)}%`,
  className = "",
  style,
  disabled = false,
  content,
  live = false,
  marker,
  children,
}) {
  const ref = useRef(null);
  const start = useRef(null);
  const verstuurd = useRef({ tijd: 0, timer: null });
  const { shown, dragging, setLive, commit, cancel } = useLiveValue(value);
  const verticaal = orientation === "vertical";
  const pct = (Math.min(max, Math.max(min, shown)) - min) / (max - min);

  const rond = (v) => Math.min(max, Math.max(min, Math.round(v / step) * step));
  const fractieOp = (ev) => {
    const r = ref.current.getBoundingClientRect();
    const f = verticaal ? (r.bottom - ev.clientY) / r.height : (ev.clientX - r.left) / r.width;
    return Math.min(1, Math.max(0, f));
  };

  const onPointerDown = (ev) => {
    if (disabled) return;
    ref.current.setPointerCapture(ev.pointerId);
    start.current = { x: ev.clientX, y: ev.clientY, value: shown, bewogen: false };
    setLive(shown);
  };
  const onPointerMove = (ev) => {
    const s = start.current;
    if (!s) return;
    const r = ref.current.getBoundingClientRect();
    const delta = verticaal ? (s.y - ev.clientY) / r.height : (ev.clientX - s.x) / r.width;
    if (Math.abs(delta) > 0.01) s.bewogen = true;
    const v = rond(s.value + delta * (max - min));
    setLive(v);
    if (live && s.bewogen) stuurLive(v);
  };
  // Tijdens het slepen: meteen sturen als het even geleden is, anders de laatste waarde iets later.
  const stuurLive = (v) => {
    const l = verstuurd.current;
    clearTimeout(l.timer);
    const stuur = () => {
      l.tijd = Date.now();
      onChange?.(v);
    };
    const wacht = LIVE_INTERVAL - (Date.now() - l.tijd);
    if (wacht <= 0) stuur();
    else l.timer = setTimeout(stuur, wacht);
  };
  const onPointerUp = (ev) => {
    const s = start.current;
    if (!s) return;
    start.current = null;
    clearTimeout(verstuurd.current.timer);
    const nieuw = s.bewogen ? shown : rond(min + fractieOp(ev) * (max - min));
    commit(nieuw);
    // value is al de laatst verstuurde waarde (zie gewenst.js), dus alleen sturen als het anders is.
    if (nieuw !== value) onChange?.(nieuw);
  };
  const onPointerCancel = () => {
    start.current = null;
    clearTimeout(verstuurd.current.timer);
    cancel();
  };
  const onKeyDown = (ev) => {
    const delta = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[ev.key];
    if (!delta || disabled) return;
    ev.preventDefault();
    const nieuw = rond(shown + delta * step * 5);
    commit(nieuw);
    onChange?.(nieuw);
  };

  return (
    <div
      ref={ref}
      className={`level level-${orientation} level-mode-${mode} ${dragging ? "is-dragging" : ""} ${className}`}
      style={{ ...style, "--pct": pct }}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-orientation={orientation}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(shown)}
      aria-valuetext={format(shown)}
      aria-disabled={disabled}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onKeyDown={onKeyDown}
    >
      {mode === "fill" ? <div className="level-fill" /> : <div className="level-thumb" />}
      {marker != null && Math.abs(marker - shown) >= (max - min) / 100 && (
        <div className="level-marker" aria-hidden style={{ "--marker": (Math.min(max, Math.max(min, marker)) - min) / (max - min) }} />
      )}
      {content && (
        <>
          <div className="level-layer">{content(shown)}</div>
          <div className="level-layer level-layer-on" aria-hidden>{content(shown)}</div>
        </>
      )}
      {typeof children === "function" ? children(shown) : children}
    </div>
  );
}
