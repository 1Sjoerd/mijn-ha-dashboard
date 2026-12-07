import { useId } from "react";

// Klein lijngrafiekje zonder assen, bijv. temperatuur van de afgelopen 24 uur.
export default function Sparkline({ points, tone = "orange", height = 40, fill = true }) {
  const id = `spark${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (!points || points.length < 2) return <div className="sparkline" style={{ height }} />;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const bereik = max - min || 1;
  const xy = points.map((p, i) => [(i / (points.length - 1)) * 100, 4 + (1 - (p - min) / bereik) * (height - 8)]);
  const lijn = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  return (
    <svg className="sparkline" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" style={{ height, "--tone": `var(--${tone})` }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={`${lijn} L100,${height} L0,${height} Z`} fill={`url(#${id})`} />}
      <path d={lijn} className="sparkline-line" />
    </svg>
  );
}
