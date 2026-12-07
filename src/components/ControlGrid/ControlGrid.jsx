// Raster zoals het Bedieningspaneel van iOS: kleine vierkante cellen (4 naast elkaar op een telefoon,
// 8 op een breed scherm) waarin modules 1×1, 1×2, 2×1, 2×2 of 4×1 cellen beslaan.
//
// <ControlGrid>
//   <ControlCell size="2x2"><ThermostatTile entity={…} /></ControlCell>
//   <ControlCell size="1x2"><LightPill entity={…} /></ControlCell>
//   <ControlCell size="1x1"><RoundToggle entity={…} /></ControlCell>
// </ControlGrid>
export default function ControlGrid({ children }) {
  return (
    <div className="control-grid-wrap">
      <div className="control-grid">{children}</div>
    </div>
  );
}

export function ControlCell({ size = "1x1", children }) {
  return <div className={`control-cell control-${size}`}>{children}</div>;
}
