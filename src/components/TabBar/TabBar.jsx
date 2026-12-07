import Glass from "../Glass/Glass.jsx";

// Zwevende tabbalk onderaan, zoals in iOS 26.
// tabs: [{ id, label, icon }], active: id van het actieve tabblad.
export default function TabBar({ tabs, active, onSelect }) {
  const index = Math.max(0, tabs.findIndex((t) => t.id === active));
  return (
    <nav className="tabbar-wrap">
      <Glass
        className="tabbar"
        role="tablist"
        style={{ "--count": tabs.length, "--index": index }}
      >
        <span className="tabbar-indicator" aria-hidden />
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActief = tab.id === active;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActief}
              className={`tabbar-item ${isActief ? "is-active" : ""}`}
              onClick={() => onSelect(tab)}
            >
              <Icon size={26} weight={isActief ? "fill" : "regular"} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </Glass>
    </nav>
  );
}
