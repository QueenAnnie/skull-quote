# Skull Quote

A public estimate page for AR Skulls (Ané Remmers). Clients pick a species, the skull and extras, see an estimate and send it to Ané on WhatsApp.

- **Prices:** all in `data.js`. Only client-facing prices go here, because this repo is public.
- **Which price list is live:** `pricing` in `data.js` (`"temp"` or `"main"`). The original pricing is also saved on the `original-pricing` branch.
- **Estimate or fixed price:** the `estimate` switches in `data.js`.
- **Holiday banner:** `holidayResumes` in `data.js`. It hides itself after that date.
- **Photos:** see `photos/README.md`. Species photos go straight to `main` (no branch). Price and wording changes go on a branch and are only merged after Ané says so.
- **Languages:** English by default, with an AF switch. The text is at the top of `app.js`.

After changing `app.js`, `data.js` or `styles.css`, bump the `?v=` number on their links in `index.html`, so phones load the new version instead of an old saved copy.

Live at **https://quote.arskulls.com** (CNAME `quote` → `queenannie.github.io`, set in the Axxess client panel under DNS Zones). Hosted with GitHub Pages (Settings > Pages > Deploy from branch `main`, folder `/ (root)`).
