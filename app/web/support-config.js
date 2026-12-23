// Keep the hosted support checkout on the production website.
// The API redirects to TECHIPEDIA_SUPPORT_URL configured in Vercel.
(() => {
  const supportUrl = "https://techipedia-five.vercel.app/api/support";
  document.querySelectorAll("[data-support-link]").forEach((link) => {
    link.href = supportUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = false;
  });
})();
