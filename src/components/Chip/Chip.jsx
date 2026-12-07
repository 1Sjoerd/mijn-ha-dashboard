import Glass from "../Glass/Glass.jsx";

// Kleine glazen "pil" met icoon en tekst. Met onClick wordt het een knop.
export default function Chip({ icon: Icon, children, onClick, tone }) {
  return (
    <Glass
      as={onClick ? "button" : "span"}
      className="chip"
      onClick={onClick}
      style={tone ? { "--tone": `var(--${tone})` } : undefined}
    >
      {Icon && <Icon size={18} weight="fill" className="chip-icon" />}
      {children}
    </Glass>
  );
}
