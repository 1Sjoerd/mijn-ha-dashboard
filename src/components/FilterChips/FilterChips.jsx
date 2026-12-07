// Rij filterknoppen (zoals in de Woning-app): één is gekozen. Waarde null = "Alle".
// options: [{ value, label }]
export default function FilterChips({ options, value, onChange, alleLabel = "Alle" }) {
  return (
    <div className="chip-row filter-chips" role="tablist">
      {alleLabel && (
        <button role="tab" aria-selected={value == null} className={value == null ? "is-active" : ""} onClick={() => onChange(null)}>
          {alleLabel}
        </button>
      )}
      {options.map((o) => (
        <button key={o.value} role="tab" aria-selected={value === o.value} className={value === o.value ? "is-active" : ""} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
