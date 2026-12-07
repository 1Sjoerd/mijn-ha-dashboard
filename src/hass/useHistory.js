import { useEffect, useState } from "react";
import { useHass } from "./HassContext.jsx";

// Haalt de geschiedenis van een sensor op (bijv. temperatuur van de afgelopen 24 uur)
// via de websocket van Home Assistant. Resultaat: een lijst getallen, of null tijdens het laden.
const cache = new Map();
const TIEN_MINUTEN = 10 * 60_000;

export function useHistory(entityId, uren = 24) {
  const { hass } = useHass();
  const sleutel = `${entityId}:${uren}`;
  const [punten, setPunten] = useState(() => cache.get(sleutel)?.punten ?? null);

  useEffect(() => {
    if (!entityId || !hass.callWS) return;
    const c = cache.get(sleutel);
    if (c && Date.now() - c.t < TIEN_MINUTEN) {
      setPunten(c.punten);
      return;
    }
    let gestopt = false;
    hass
      .callWS({
        type: "history/history_during_period",
        start_time: new Date(Date.now() - uren * 3600_000).toISOString(),
        entity_ids: [entityId],
        minimal_response: true,
        no_attributes: true,
      })
      .then((res) => {
        const lijst = (res?.[entityId] ?? []).map((r) => parseFloat(r.s)).filter((n) => !isNaN(n));
        cache.set(sleutel, { t: Date.now(), punten: lijst });
        if (!gestopt) setPunten(lijst);
      })
      .catch((err) => console.warn("Geschiedenis ophalen mislukt", entityId, err));
    return () => {
      gestopt = true;
    };
  }, [sleutel]); // eslint-disable-line react-hooks/exhaustive-deps

  return punten;
}
