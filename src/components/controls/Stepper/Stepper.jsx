import { Minus, Plus } from "@phosphor-icons/react";
import { useLiveValue } from "../../../hass/useLiveValue.js";

// Waarde met min/plus-knoppen, bijv. voor de thermostaat.
export default function Stepper({ value, onChange, min = 7, max = 30, step = 0.5, format = (v) => v, compact = false }) {
  const { shown, commit } = useLiveValue(value);
  const zet = (d) => {
    const v = Math.min(max, Math.max(min, Math.round((shown + d) / step) * step));
    commit(v);
    onChange?.(v);
  };
  return (
    <div className={`stepper ${compact ? "is-compact" : ""}`}>
      <button type="button" aria-label="Lager" onClick={() => zet(-step)} disabled={shown <= min}>
        <Minus size={compact ? 16 : 20} weight="bold" />
      </button>
      <span className="stepper-value">{format(shown)}</span>
      <button type="button" aria-label="Hoger" onClick={() => zet(step)} disabled={shown >= max}>
        <Plus size={compact ? 16 : 20} weight="bold" />
      </button>
    </div>
  );
}
