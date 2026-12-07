// Gesegmenteerde keuze zoals in iOS, met een glijdend blokje.
// options: [{ value, label, icon }]
export default function Segmented({ options, value, onChange, label }) {
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <div className="segmented" role="radiogroup" aria-label={label} style={{ "--count": options.length, "--index": index }}>
      <span className="segmented-indicator" aria-hidden />
      {options.map(({ value: v, label: l, icon: Icon }) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={v === value}
          className={v === value ? "is-active" : ""}
          onClick={() => onChange?.(v)}
        >
          {Icon && <Icon size={16} weight={v === value ? "fill" : "regular"} />}
          {l}
        </button>
      ))}
    </div>
  );
}
