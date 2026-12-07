// Lader voor mijn-dashboard: laadt altijd de nieuwste versie (zie vite.config.js).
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
