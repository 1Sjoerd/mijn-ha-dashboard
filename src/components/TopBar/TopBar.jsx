// Navigatiebalk bovenaan: knoppen links en rechts, en een kleine titel
// die verschijnt zodra de grote titel uit beeld scrolt (zoals in iOS).
export default function TopBar({ title, compact, leading, trailing }) {
  return (
    <div className={`topbar ${compact ? "is-compact" : ""}`}>
      <div className="topbar-side">{leading}</div>
      <div className="topbar-title" aria-hidden={!compact}>{title}</div>
      <div className="topbar-side topbar-trailing">{trailing}</div>
    </div>
  );
}
