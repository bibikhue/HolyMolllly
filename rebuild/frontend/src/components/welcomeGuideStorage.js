export const WELCOME_GUIDE_STORAGE_KEY = "mapsosa-welcome-guide-v1";

export function shouldShowWelcomeGuide() {
  for (const name of ["localStorage", "sessionStorage"]) {
    try {
      if (window[name].getItem(WELCOME_GUIDE_STORAGE_KEY) === "seen") return false;
    } catch { /* The guide remains usable when browser storage is unavailable. */ }
  }
  return true;
}

export function rememberWelcomeGuide() {
  for (const name of ["localStorage", "sessionStorage"]) {
    try {
      window[name].setItem(WELCOME_GUIDE_STORAGE_KEY, "seen");
      return;
    } catch { /* Fall back to this tab's session when persistent storage is blocked. */ }
  }
}
