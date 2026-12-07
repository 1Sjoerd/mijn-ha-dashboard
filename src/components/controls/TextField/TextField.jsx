import { useEffect, useRef, useState } from "react";

// Tekstveld voor in een lijstrij (zoals de naam van een ruimte in Instellingen).
// onChange wordt pas aangeroepen als je klaar bent: bij Gereed/Enter, als je ergens anders tikt
// of als je de pagina verlaat. Zo wordt niet elke letter apart opgeslagen.
export default function TextField({ value, onChange, placeholder, label, className = "" }) {
  const [tekst, setTekst] = useState(value ?? "");
  const laatste = useRef({ tekst, value, onChange });
  laatste.current = { tekst, value, onChange };

  // Iemand anders (of een ander toestel) wijzigde de waarde: overnemen.
  useEffect(() => setTekst(value ?? ""), [value]);

  const klaar = () => {
    const { tekst: t, value: v, onChange: f } = laatste.current;
    if (t.trim() !== (v ?? "")) f(t.trim());
  };
  // Ook bewaren als je weggaat terwijl je nog aan het typen bent.
  useEffect(() => klaar, []);

  return (
    <input
      className={`text-field ${className}`}
      type="text"
      aria-label={label}
      value={tekst}
      placeholder={placeholder}
      enterKeyHint="done"
      autoComplete="off"
      onChange={(ev) => setTekst(ev.target.value)}
      onBlur={klaar}
      onKeyDown={(ev) => ev.key === "Enter" && ev.currentTarget.blur()}
    />
  );
}
