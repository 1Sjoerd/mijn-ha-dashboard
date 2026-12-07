// Met welke pagina Home Assistant opent. Home Assistant bewaart dat zelf onder de sleutel "core":
// per gebruiker (userData) en voor iedereen (systemData). Bij openen telt eerst de eigen keuze,
// dan die voor iedereen, en anders Home. In de menu's van Home Assistant kun je een eigen paneel
// als dit niet kiezen, maar de instelling accepteert het wel.
const KERN = "core";

export const isStartpagina = (hass, pad, voorIedereen) =>
  (voorIedereen ? hass.systemData : hass.userData)?.default_panel === pad;

export function zetStartpagina(hass, pad, voorIedereen, aan) {
  const { default_panel: _weg, ...rest } = (voorIedereen ? hass.systemData : hass.userData) ?? {};
  return hass.callWS({
    type: voorIedereen ? "frontend/set_system_data" : "frontend/set_user_data",
    key: KERN,
    value: aan ? { ...rest, default_panel: pad } : rest,
  });
}
