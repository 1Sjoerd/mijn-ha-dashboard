import Glass from "../Glass/Glass.jsx";

// Ronde glazen knop, zoals de knoppen in de navigatiebalk van iOS 26.
// Geef een icoon (Phosphor-component) of eigen inhoud (bijv. initialen) mee.
export default function GlassButton({ icon: Icon, label, onClick, children }) {
  return (
    <Glass as="button" className="glass-button" onClick={onClick} aria-label={label} title={label}>
      {Icon ? <Icon size={22} weight="bold" /> : children}
    </Glass>
  );
}
