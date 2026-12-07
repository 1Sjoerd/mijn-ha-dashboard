import { useEffect, useState } from "react";

// De huidige tijd, elke `ms` milliseconden bijgewerkt.
export function useNu(ms = 30_000) {
  const [nu, setNu] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNu(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return nu;
}

export function groetVoor(datum) {
  const uur = datum.getHours();
  return uur < 6 ? "Goedenacht" : uur < 12 ? "Goedemorgen" : uur < 18 ? "Goedemiddag" : "Goedenavond";
}

export const datumTekst = (d, opties = { weekday: "long", day: "numeric", month: "long" }) =>
  d.toLocaleDateString("nl-NL", opties);

export const tijdTekst = (d) => d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
