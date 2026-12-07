import { useRef, useState } from "react";
import { DotsSixVertical } from "@phosphor-icons/react";
import Glass from "../Glass/Glass.jsx";

// Lijst in iOS-stijl waarvan je de volgorde verandert door aan het greepje rechts te slepen.
// Met het toetsenbord: greepje kiezen en pijltje omhoog/omlaag.
// items: [{ id, label, ... }], renderRow(item) → inhoud van de rij, onReorder(ids) → nieuwe volgorde.
export default function SortableList({ items, renderRow, onReorder, onSelect }) {
  const lijst = useRef(null);
  const [sleep, setSleep] = useState(null); // { index, dy, hoogte }

  const doel = sleep
    ? Math.max(0, Math.min(items.length - 1, sleep.index + Math.round(sleep.dy / sleep.hoogte)))
    : -1;

  const verplaats = (van, naar) => {
    if (van === naar) return;
    const ids = items.map((i) => i.id);
    const [weg] = ids.splice(van, 1);
    ids.splice(naar, 0, weg);
    onReorder(ids);
  };

  const begin = (ev, index) => {
    ev.preventDefault();
    ev.currentTarget.setPointerCapture(ev.pointerId);
    const rij = lijst.current.children[index];
    setSleep({ index, dy: 0, startY: ev.clientY, hoogte: rij.offsetHeight });
  };
  const beweeg = (ev) => sleep && setSleep({ ...sleep, dy: ev.clientY - sleep.startY });
  const einde = () => {
    if (!sleep) return;
    verplaats(sleep.index, doel);
    setSleep(null);
  };

  // Hoe ver elke rij moet opschuiven om plek te maken voor de rij die je sleept.
  const verschuiving = (i) => {
    if (!sleep) return 0;
    if (i === sleep.index) return sleep.dy;
    if (sleep.index < i && i <= doel) return -sleep.hoogte;
    if (doel <= i && i < sleep.index) return sleep.hoogte;
    return 0;
  };

  return (
    <Glass className={`list-group sortable ${sleep ? "is-sorting" : ""}`}>
      <div ref={lijst} role="list">
        {items.map((item, i) => (
          <div
            key={item.id}
            role="listitem"
            className={`list-row sortable-row ${sleep?.index === i ? "is-dragging" : ""}`}
            style={{ transform: `translateY(${verschuiving(i)}px)` }}
          >
            {onSelect ? (
              <button type="button" className="sortable-main" onClick={() => onSelect(item)}>
                {renderRow(item)}
              </button>
            ) : (
              <div className="sortable-main">{renderRow(item)}</div>
            )}
            <button
              type="button"
              className="sortable-handle"
              aria-label={`${item.label} verplaatsen`}
              onPointerDown={(ev) => begin(ev, i)}
              onPointerMove={beweeg}
              onPointerUp={einde}
              onPointerCancel={() => setSleep(null)}
              onKeyDown={(ev) => {
                if (ev.key === "ArrowUp" && i > 0) verplaats(i, i - 1);
                else if (ev.key === "ArrowDown" && i < items.length - 1) verplaats(i, i + 1);
                else return;
                ev.preventDefault();
              }}
            >
              <DotsSixVertical size={22} weight="bold" />
            </button>
          </div>
        ))}
      </div>
    </Glass>
  );
}
