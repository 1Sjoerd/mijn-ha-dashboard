import { useEffect, useState } from "react";

// Voor schuifregelaars en draaiknoppen: toont tijdens het slepen de waarde van je vinger,
// en daarna de nieuwe waarde totdat Home Assistant hem bevestigt (anders "springt" hij terug).
export function useLiveValue(value) {
  const [live, setLive] = useState(null);
  const [pending, setPending] = useState(null);

  useEffect(() => setPending(null), [value]);
  useEffect(() => {
    if (pending === null) return;
    const t = setTimeout(() => setPending(null), 4000);
    return () => clearTimeout(t);
  }, [pending]);

  return {
    shown: live ?? pending ?? value,
    dragging: live !== null,
    setLive,
    commit: (v) => {
      setLive(null);
      setPending(v);
    },
    cancel: () => setLive(null),
  };
}
