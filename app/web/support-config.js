// Keep the Bachs checkout destination on the server.
// The public page only links to /api/support; it does not contain the checkout URL.
(() => {
  document.querySelectorAll("[data-support-link]").forEach((link) => {
    link.href = "https://techipedia-five.vercel.app/api/support";
    link.hidden = false;
  });
})();
