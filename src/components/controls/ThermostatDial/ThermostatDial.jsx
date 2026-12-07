import { useRef } from "react";
import { useLiveValue } from "../../../hass/useLiveValue.js";
import { getalNL } from "../../../hass/selectors.js";

// Ronde thermostaatknop (270°). Sleep het bolletje rond om de gewenste temperatuur te zetten.
// tone: kleur van de boog ("orange" = verwarmen, "blue" = koelen, "gray" = uit).
const START = 135;
const BOOG = 270;

function punt(cx, cy, r, graden) {
  const rad = (graden * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}
function boog(cx, cy, r, van, tot) {
  const [x1, y1] = punt(cx, cy, r, van);
  const [x2, y2] = punt(cx, cy, r, tot);
  return `M ${x1} ${y1} A ${r} ${r} 0 ${tot - van > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

export default function ThermostatDial({
  value,
  current,
  min = 7,
  max = 30,
  step = 0.5,
  onChange,
  tone = "orange",
  size = 260,
  label,
  sublabel,
  disabled,
}) {
  const ref = useRef(null);
  const { shown, dragging, setLive, commit } = useLiveValue(value);
  const c = 100;
  const r = 84;
  const f = (Math.min(max, Math.max(min, shown)) - min) / (max - min);
  const fHuidig = current != null ? (Math.min(max, Math.max(min, current)) - min) / (max - min) : null;
  const [kx, ky] = punt(c, c, r, START + BOOG * f);

  const waardeOp = (ev) => {
    const b = ref.current.getBoundingClientRect();
    let a = (Math.atan2(ev.clientY - (b.top + b.height / 2), ev.clientX - (b.left + b.width / 2)) * 180) / Math.PI;
    if (a < 90) a += 360; // 135…405 graden is de boog
    const fr = Math.min(1, Math.max(0, (a - START) / BOOG));
    return Math.round((min + fr * (max - min)) / step) * step;
  };

  return (
    <div className={`dial ${dragging ? "is-dragging" : ""}`} style={{ width: size, height: size, "--tone": `var(--${tone})` }}>
      <svg
        ref={ref}
        viewBox="0 0 200 200"
        role="slider"
        aria-label={label ?? "Gewenste temperatuur"}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={shown}
        tabIndex={0}
        onPointerDown={(ev) => {
          if (disabled) return;
          ev.currentTarget.setPointerCapture(ev.pointerId);
          setLive(waardeOp(ev));
        }}
        onPointerMove={(ev) => dragging && setLive(waardeOp(ev))}
        onPointerUp={(ev) => {
          if (!dragging) return;
          const v = waardeOp(ev);
          commit(v);
          if (v !== value) onChange?.(v);
        }}
        onKeyDown={(ev) => {
          const d = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step }[ev.key];
          if (!d) return;
          ev.preventDefault();
          const v = Math.min(max, Math.max(min, shown + d));
          commit(v);
          onChange?.(v);
        }}
      >
        <path d={boog(c, c, r, START, START + BOOG)} className="dial-track" />
        {/* streepjes */}
        {Array.from({ length: 55 }, (_, i) => {
          const g = START + (BOOG * i) / 54;
          const [x1, y1] = punt(c, c, 66, g);
          const [x2, y2] = punt(c, c, i % 9 === 0 ? 58 : 62, g);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="dial-tick" />;
        })}
        <path d={boog(c, c, r, START, START + Math.max(0.5, BOOG * f))} className="dial-value" />
        {fHuidig != null && (
          <circle cx={punt(c, c, r, START + BOOG * fHuidig)[0]} cy={punt(c, c, r, START + BOOG * fHuidig)[1]} r="3" className="dial-current" />
        )}
        <circle cx={kx} cy={ky} r="11" className="dial-knob" />
      </svg>
      <div className="dial-center">
        {sublabel && <span className="dial-sub">{sublabel}</span>}
        <span className="dial-value-text">
          {getalNL(shown)}
          <span className="dial-deg">°</span>
        </span>
        {current != null && <span className="dial-sub">Nu {getalNL(current)}°</span>}
      </div>
    </div>
  );
}
