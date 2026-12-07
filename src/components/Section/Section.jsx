// Een blok met kop, bijv. "Favorieten". action: optionele knop rechts van de kop.
// note: kleine uitlegtekst onder het blok (zoals in de Instellingen-app van iOS).
export default function Section({ title, action, note, children }) {
  return (
    <section className="section">
      {(title || action) && (
        <div className="section-head">
          <h2>{title}</h2>
          {action}
        </div>
      )}
      {children}
      {note && <p className="section-note">{note}</p>}
    </section>
  );
}
