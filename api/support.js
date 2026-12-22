// Server-side redirect to Techipedia's hosted Bachs payment link.
// Configure TECHIPEDIA_SUPPORT_URL in Vercel Production environment variables.
module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  const destination = process.env.TECHIPEDIA_SUPPORT_URL;
  if (!destination) {
    return res.status(503).send("Support payments are temporarily unavailable.");
  }

  let checkout;
  try {
    checkout = new URL(destination);
  } catch {
    return res.status(503).send("Support payments are temporarily unavailable.");
  }

  // Fail closed: only allow the expected Bachs hosted payment URL format.
  if (
    checkout.protocol !== "https:" ||
    checkout.hostname !== "checkout.bachs.io" ||
    !checkout.pathname.startsWith("/pay/")
  ) {
    return res.status(503).send("Support payments are temporarily unavailable.");
  }

  res.setHeader("Referrer-Policy", "no-referrer");
  return res.redirect(302, checkout.toString());
};
