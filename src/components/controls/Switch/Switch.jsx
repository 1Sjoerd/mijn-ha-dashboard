// Aan/uit-schakelaar zoals in iOS.
export default function Switch({ checked, onChange, label, disabled, tone = "green" }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      className="switch"
      style={{ "--tone": `var(--${tone})` }}
      onClick={(ev) => {
        ev.stopPropagation();
        onChange?.(!checked);
      }}
    >
      <span className="switch-knob" />
    </button>
  );
}
