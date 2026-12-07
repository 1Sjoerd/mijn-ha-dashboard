// Voortgangsring, bijv. voor luchtvochtigheid of energieverbruik. value: 0 t/m 1.
export default function Ring({ value, size = 64, stroke = 7, tone = "blue", children }) {
  const r = (size - stroke) / 2;
  const omtrek = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <div className="ring" style={{ width: size, height: size, "--tone": `var(--${tone})` }}>
      <svg viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className="ring-track" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          className="ring-value"
          strokeDasharray={omtrek}
          strokeDashoffset={omtrek * (1 - v)}
        />
      </svg>
      <div className="ring-center">{children}</div>
    </div>
  );
}
