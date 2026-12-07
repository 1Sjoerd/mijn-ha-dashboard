import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Bouwt naar de map dist/ met drie bestanden. Kopieer ze alle drie naar /config/www/ in Home Assistant:
//   mijn-dashboard.js           kleine lader (dit bestand noem je in configuration.yaml)
//   mijn-dashboard-app.js       het dashboard zelf
//   mijn-dashboard-versie.txt   versienummer van het dashboard
//
// Waarom een lader? Home Assistant laat browsers en de app bestanden uit /local 31 dagen bewaren.
// De lader verandert nooit; hij vraagt elke keer het (piepkleine) versienummer op en laadt dan de
// juiste versie van het dashboard. Bijwerken = bestanden vervangen, zonder Home Assistant te herstarten.
const LADER = `// Lader voor mijn-dashboard: laadt altijd de nieuwste versie (zie vite.config.js).
const map = new URL(".", import.meta.url);
const onthoud = (waarde) => {
  try {
    if (waarde) localStorage.setItem("mijn-dashboard-versie", waarde);
    return localStorage.getItem("mijn-dashboard-versie");
  } catch (e) {
    return null;
  }
};
let versie = onthoud() || "0";
try {
  // Hooguit 3 seconden wachten; anders de laatst bekende versie (uit de cache van de browser).
  const stop = new AbortController();
  const wekker = setTimeout(() => stop.abort(), 3000);
  const antwoord = await fetch(new URL("mijn-dashboard-versie.txt?t=" + Date.now(), map), {
    cache: "no-store",
    signal: stop.signal,
  });
  clearTimeout(wekker);
  if (antwoord.ok) {
    versie = (await antwoord.text()).trim();
    onthoud(versie);
  }
} catch (e) {
  // Geen (snel) antwoord: de laatst bekende versie gebruiken.
}
await import(new URL("mijn-dashboard-app.js?v=" + encodeURIComponent(versie), map).href);
`;

function lader() {
  return {
    name: "mijn-dashboard-lader",
    apply: "build",
    writeBundle(opties) {
      const map = opties.dir ?? "dist";
      const app = readFileSync(join(map, "mijn-dashboard-app.js"));
      const versie = createHash("sha256").update(app).digest("hex").slice(0, 12);
      writeFileSync(join(map, "mijn-dashboard-versie.txt"), versie + "\n");
      writeFileSync(join(map, "mijn-dashboard.js"), LADER);
    },
  };
}

export default defineConfig({
  plugins: [react(), lader()],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    lib: {
      entry: "src/panel.jsx",
      formats: ["es"],
      fileName: () => "mijn-dashboard-app.js",
    },
  },
});
