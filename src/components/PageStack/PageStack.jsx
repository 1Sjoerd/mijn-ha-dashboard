import { useLayoutEffect, useRef, useState } from "react";

const DUUR = 500; // ms, gelijk aan de animatie in PageStack.css
const LOSLAAT_DUUR = 350; // ms, afronden van het vegen nadat je loslaat
const MEESCHUIVEN = 0.3; // de pagina eronder schuift 30% mee (zoals in iOS)
const DIM = 0.25; // hoe donker de pagina eronder is als hij helemaal bedekt is

// Paginastapel zoals de navigatie in iOS:
// - dieper (bijv. dashboard → instellingen): de nieuwe pagina schuift van rechts over de oude,
//   die een stukje naar links meeschuift en iets donkerder wordt;
// - terug: precies andersom;
// - vegen vanaf de linkerrand: de pagina volgt je vinger. Laat je ver genoeg (of snel genoeg) los,
//   dan ga je terug; anders veert hij terug op zijn plek.
// Pagina's eronder blijven bestaan (verborgen), zodat ze bij terugkomen hun stand houden:
// gekozen kamer, scrollpositie, opengeklapte onderdelen.
//
// pageKey: unieke naam van de pagina (bijv. het pad), depth: hoe diep (0 = startpagina),
// children: de pagina zelf, onBack(sleutelVanVorigePagina): ga terug (na vegen).
export default function PageStack({ pageKey, depth, onBack, children }) {
  const [stapel, setStapel] = useState([{ key: pageKey, depth, el: children }]);
  const [weg, setWeg] = useState(null); // pagina die er bij "terug" uit schuift
  const [richting, setRichting] = useState(null); // "push" | "pop" | null
  const [slepen, setSlepen] = useState(false); // vegen vanaf de rand bezig (of aan het afronden)
  const timer = useRef();
  const vakken = useRef(new Map()); // key → DOM-element van elk vak
  const veeg = useRef(null); // gegevens van het lopende veeggebaar
  const zonderAnimatieVolgende = useRef(false); // na een geslaagde veeg is de pagina al weg

  const boven = stapel[stapel.length - 1];
  const laatste = stapel.length - 1;

  useLayoutEffect(() => {
    if (pageKey === boven.key) return;
    const nieuw = { key: pageKey, depth, el: children };
    const zelfdeIndex = stapel.findIndex((p) => p.key === pageKey);
    const zonderAnimatie =
      zonderAnimatieVolgende.current || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    zonderAnimatieVolgende.current = false;

    if (zelfdeIndex >= 0) {
      // Terug naar een pagina die al in de stapel zit.
      setWeg(boven);
      setStapel(stapel.slice(0, zelfdeIndex + 1));
      setRichting("pop");
    } else if (depth > boven.depth) {
      setWeg(null);
      setStapel([...stapel, nieuw]);
      setRichting("push");
    } else if (depth < boven.depth) {
      // Terug naar een pagina die nog niet in de stapel zat (bijv. na een directe link).
      setWeg(boven);
      setStapel([...stapel.filter((p) => p.depth < depth), nieuw]);
      setRichting("pop");
    } else {
      // Zelfde niveau: gewoon wisselen.
      setWeg(null);
      setStapel([...stapel.slice(0, -1), nieuw]);
      setRichting(null);
    }
    if (zonderAnimatie) {
      setRichting(null);
      setWeg(null);
    }
    // Een eventueel veeggebaar is hiermee klaar: alles terug naar de gewone stand.
    veeg.current = null;
    setSlepen(false);
    for (const el of vakken.current.values()) zetStand(el, null);

    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setWeg(null);
      setRichting(null);
    }, DUUR);
  }, [pageKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => () => clearTimeout(timer.current), []);

  // ---- Vegen vanaf de linkerrand ----

  const kanVegen = stapel.length > 1 && !richting && !weg;

  const begin = (e) => {
    if (!kanVegen || veeg.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    const breedte = e.currentTarget.parentElement.offsetWidth;
    try {
      e.currentTarget.setPointerCapture(e.pointerId); // vinger blijft van ons, ook buiten de strook
    } catch {
      /* geen echte aanwijzer (bijv. nagebootst): dan maar zonder */
    }
    veeg.current = { id: e.pointerId, startX: e.clientX, x: e.clientX, t: e.timeStamp, v: 0, breedte, bezig: false };
  };

  const beweeg = (e) => {
    const g = veeg.current;
    if (!g || g.id !== e.pointerId || g.klaar) return;
    const dx = Math.max(0, e.clientX - g.startX);
    if (!g.bezig) {
      if (dx < 6) return; // nog een tik, geen veeg
      g.bezig = true;
      setSlepen(true);
    }
    const dt = e.timeStamp - g.t;
    if (dt > 0) g.v = 0.7 * ((e.clientX - g.x) / dt) + 0.3 * g.v; // px per ms, afgevlakt
    g.x = e.clientX;
    g.t = e.timeStamp;
    toon(dx / g.breedte, false);
  };

  const einde = (e) => {
    const g = veeg.current;
    if (!g || g.id !== e.pointerId || g.klaar) return;
    if (!g.bezig) {
      veeg.current = null;
      return;
    }
    g.klaar = true;
    const p = Math.max(0, g.x - g.startX) / g.breedte;
    const terug = e.type !== "pointercancel" && (p > 0.4 || (g.v > 0.35 && p > 0.05)) && g.v > -0.2;
    toon(terug ? 1 : 0, true);
    setTimeout(() => {
      if (veeg.current !== g) return;
      if (terug) {
        // Pagina is al weggeschoven: de adreswijziging hoeft niet nog eens te animeren.
        zonderAnimatieVolgende.current = true;
        onBack?.(stapel[laatste - 1].key);
        // Vangnet: kwam er toch geen adreswijziging, zet de pagina dan terug.
        setTimeout(() => {
          if (veeg.current !== g) return;
          zonderAnimatieVolgende.current = false;
          veeg.current = null;
          setSlepen(false);
          for (const el of vakken.current.values()) zetStand(el, null);
        }, 1500);
      } else {
        veeg.current = null;
        setSlepen(false);
        for (const el of vakken.current.values()) zetStand(el, null);
      }
    }, LOSLAAT_DUUR);
  };

  // p = hoe ver de bovenste pagina weggeschoven is (0 = op zijn plek, 1 = helemaal weg).
  function toon(p, animeer) {
    const bovenEl = vakken.current.get(stapel[laatste].key);
    const onderEl = vakken.current.get(stapel[laatste - 1].key);
    zetStand(bovenEl, { x: `${p * 100}%`, animeer });
    zetStand(onderEl, { x: `${-(1 - p) * MEESCHUIVEN * 100}%`, dim: (1 - p) * DIM, animeer });
  }

  const klasse = (i) => {
    if (slepen && i === laatste) return "is-top is-dragging";
    if (slepen && i === laatste - 1) return "is-peeking";
    if (i === laatste) return richting === "push" ? "is-entering" : richting === "pop" ? "is-revealed" : "is-top";
    if (i === laatste - 1 && richting === "push") return "is-covered";
    return "is-hidden";
  };

  return (
    <div className="page-stack">
      {stapel.map((p, i) => (
        <div
          key={p.key}
          ref={(el) => (el ? vakken.current.set(p.key, el) : vakken.current.delete(p.key))}
          className={`page-stack-item ${klasse(i)}`}
          aria-hidden={i !== laatste || undefined}
          inert={i !== laatste ? "" : undefined}
        >
          {/* De bovenste pagina krijgt steeds het nieuwste element; de rest blijft zoals hij was.
              Let op: vlak na een adreswijziging (voordat de stapel is bijgewerkt) hoort `children`
              al bij de nieuwe pagina; dan mag het oude vak die niet tekenen, anders gaat zijn stand verloren. */}
          {i === laatste && p.key === pageKey ? children : p.el}
          {/* Smalle strook langs de linkerrand om terug te vegen (alleen als er iets is om naar terug te gaan). */}
          {i === laatste && kanVegen && (
            <div
              className="page-stack-edge"
              aria-hidden
              onPointerDown={begin}
              onPointerMove={beweeg}
              onPointerUp={einde}
              onPointerCancel={einde}
            />
          )}
        </div>
      ))}
      {/* Zelfde key als toen hij bovenaan stond: React houdt de pagina vast (met zijn scrollpositie). */}
      {weg && (
        <div key={weg.key} className="page-stack-item is-leaving" aria-hidden inert="">
          {weg.el}
        </div>
      )}
    </div>
  );
}

// Zet de positie (en donkerte) van een vak tijdens het vegen; null = terug naar de stand uit de CSS.
function zetStand(el, stand) {
  if (!el) return;
  if (!stand) {
    el.style.transform = "";
    el.style.transition = "";
    el.style.removeProperty("--dim");
    el.style.removeProperty("--dim-duur");
    return;
  }
  el.style.setProperty("--dim-duur", stand.animeer ? `${LOSLAAT_DUUR}ms` : "0ms");
  el.style.transition = stand.animeer ? `transform ${LOSLAAT_DUUR}ms cubic-bezier(0.32, 0.72, 0, 1)` : "none";
  el.style.transform = `translateX(${stand.x})`;
  if (stand.dim !== undefined) el.style.setProperty("--dim", stand.dim);
}
