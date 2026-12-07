import Glass from "../Glass/Glass.jsx";

// Kaart met één meetwaarde, bijv. temperatuur of luchtvochtigheid.
// tone: kleur van het icoon ("orange", "blue", "teal"…).
export default function StatCard({ icon: Icon, value, label, tone = "orange" }) {
  return (
    <Glass className="stat-card" style={{ "--tone": `var(--${tone})` }}>
      {Icon && <Icon size={22} weight="fill" className="stat-card-icon" />}
      <span className="stat-card-value">{value}</span>
      <span className="stat-card-label">{label}</span>
    </Glass>
  );
}
