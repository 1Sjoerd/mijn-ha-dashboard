import { useState } from "react";
import TopBar from "../TopBar/TopBar.jsx";

// Een scherm met grote titel (iOS "large title"), eigen scrollgebied en bovenbalk.
// hero: eigen kop in plaats van de standaard grote titel. className: extra klasse (per variant).
export default function Page({ title, subtitle, hero, leading, trailing, className = "", children }) {
  const [compact, setCompact] = useState(false);
  return (
    <div className={`page ${className}`}>
      <TopBar title={title} compact={compact} leading={leading} trailing={trailing} />
      <main className="page-scroll" onScroll={(e) => setCompact(e.currentTarget.scrollTop > 48)}>
        <div className="page-content">
          {hero ?? (
            <header className="page-hero">
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </header>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
