// Public checkout URL only. Never put a Bachs secret API key in this file.
// Create a Bachs payment link or hosted checkout, then paste its public URL below.
window.TECHIPEDIA_SUPPORT_URL = "";

(() => {
  const raw = window.TECHIPEDIA_SUPPORT_URL;
  if (!raw) return;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return;
    document.querySelectorAll("[data-support-link]").forEach((link) => {
      link.href = url.href;
      link.hidden = false;
    });
  } catch {
    // Keep the support link hidden until a valid HTTPS checkout URL is configured.
  }
})();
