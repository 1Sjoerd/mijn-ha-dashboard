import Glass from "../Glass/Glass.jsx";

// Basis voor widgets zoals op het beginscherm van iOS.
// size: "s" (vierkant), "m" (breed), "l" (groot vierkant). Binnen een WidgetGrid bepaalt het raster
// de maat; los gebruikt houden ze zelf de juiste verhouding.
// In een widget kun je deze klassen gebruiken: widget-title, widget-label, widget-small, widget-big.
export default function Widget({ size = "s", className = "", style, children }) {
  return (
    <Glass className={`widget widget-${size} ${className}`} style={style}>
      {children}
    </Glass>
  );
}

// Raster voor widgets: 2 kolommen op een telefoon, 4 op een breed scherm. Elke cel is vierkant.
export function WidgetGrid({ children }) {
  return (
    <div className="widget-grid-wrap">
      <div className="widget-grid">{children}</div>
    </div>
  );
}
