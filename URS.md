# Skull Quote: User Requirements Specification (URS)

**Owner:** Ané Remmers, AR Skulls (Johannesburg), arskulls.com
**Version:** 1.2, 10 December 2026
**Status:** Built, awaiting Ané's review before going live

---

## 1. Purpose

A public web page where potential clients can build their own **estimate** for a hand-painted skull, without waiting for Ané to reply. It is especially for times when Ané is away (for example, on holiday until 9 January 2027).

The estimate is not a final quote. Ané confirms every final quote personally.

## 2. Users

| User | Need |
|---|---|
| Potential client (public) | Pick a species and options, see a clear estimate, and send it to Ané easily. |
| Ané (owner) | Receive estimates on WhatsApp, update prices and text easily, and keep private business figures private. |

## 3. Voice and tone

- **UR-01** The page speaks in the first person ("I", "Ek"), never "we". Clients deal with Ané as a person, not a company.
- **UR-02** The look and feel follows arskulls.com: dark, bold, gallery-like, with uppercase headings and gold/bronze accents.

## 4. Language

- **UR-03** English is the default language.
- **UR-04** A visible switch lets the client change to Afrikaans (and back). The page remembers the choice on that device.

## 5. Holiday notice

- **UR-05** A banner shows: "I'm currently on holiday and will only resume after 9 January" (and the Afrikaans equivalent).
- **UR-06** The banner shows no other dates. It hides itself automatically once the resume date has passed.

## 6. Quote flow

The client works through these steps in order. Each step appears once the previous one is answered.

1. **Species**: choose from the species list. A photo of the species is shown (see section 8).
2. **The skull**: "I have my own skull" or "Please source a skull for me".
3. **Art finishes** (optional, temporary pricing only): texture, gold leaf, flower crown.
4. **Cleaning**: always included (see section 7).
5. **Extras** (optional): Trophy Care, Pedestal mounts (S/M/L), Rush fee.
6. **Shipping** (per skull, each in its own parcel): no shipping, or Small, Medium or Large.
7. **Details**: the client's name and surname (**required**) and any ideas or art style (optional).
8. **Estimate**: a line-by-line breakdown and a total, then the WhatsApp button.

### Several skulls in one order

- **UR-06a** A client can quote for several skulls in one go. After the shipping step, "+ Add another skull" starts the next skull from step 1. Each skull has its own species, skull choice, art finishes, cleaning, extras and shipping.
- **UR-06b** Once there is more than one skull, a row of tabs at the top shows them ("1. Kudu", "2. Impala"). Tapping one opens it for changes; × removes it.
- **UR-06c** Every skull ships in **its own parcel**, so shipping is chosen and charged per skull. The client's name and notes are for the whole order.
- **UR-06d** The estimate (on screen and in WhatsApp) lists each skull under its own heading with its lines (shipping included) and a subtotal, then the estimated total. With only one skull, the subtotal is left out.

## 7. Pricing rules

- **UR-07 Artwork**: one price per species, shown as an estimate. The art style does not change the estimate; Ané sets the final art price.
- **UR-07a Two price lists**: the site holds the **main** price list and a **temporary** one, switched with one setting (`pricing` in `data.js`). The original pricing is also kept on the `original-pricing` branch in GitHub.
- **UR-07b Temporary pricing** (live from 10 December 2026): the art base is the main art price less 20%, rounded to R10. The client can add optional art finishes, each a percentage of that base, rounded to R10:
  - Texture: 15%
  - Gold leaf: 7.5%
  - Flower crown: 25%
  Base + texture + gold leaf comes to about 2% below the main art price; the flower crown goes on top. In main pricing, the art finishes step is hidden.
- **UR-07c Art finish prices are never shown**: the client only ticks the finishes they want. The estimate shows one artwork amount that includes them (for example "Artwork (hand-painted, texture, gold leaf)"), so no finish is priced separately on screen or in the WhatsApp message. The other extras (Trophy Care, pedestal mounts, rush fee) and shipping still show their prices.
- **UR-08 Sourcing**: available only for species Ané can source. For those species, the quote adds:
  - the skull cost (an estimate), and
  - a non-refundable R300 booking fee, credited to the client if the project is completed.
- **UR-09 Sourcing unavailable**: Ankole, Barbary sheep, Hippo, Hyena, Leopard, Lion, Rhino and Roe Deer cannot be sourced. For these, the option is greyed out with a note that the client needs their own skull.
- **UR-10 Cleaning**: every quote includes cleaning at the species' cleaning price. This is the **only fixed price** on the page. It carries the note: "Once your skull arrives I assess it. If it was already cleaned properly, this cost falls away. If your skull was cleaned by Skull Taxidermists, the cost also falls away: just tick the box below."
- **UR-11 Cleaned by Skull Taxidermists**: if the client has their own skull, they can tick "My skull was cleaned by Skull Taxidermists" (with a link to skulltaxidermists.co.za). Cleaning is then removed from the quote. A skull Ané sources always includes cleaning.
- **UR-12 Shipping**: Small R300, Medium R600, Large R800, all estimates. "No shipping needed" is R0.
- **UR-13 Extras**: Trophy Care 100ml R150; Pedestal mount Small R350, Medium R650, Large R750; Rush fee R1,000. All are estimates. The rush fee is **hidden** (since 10 December 2026, so clients aren't put off). Pedestal mounts are **temporarily hidden** (since 10 December 2026, while manufacturing is sorted out); each extra can be hidden with `hidden: true` in `data.js`.
- **UR-14 Wording**: everything except cleaning is labelled an estimate. The total is labelled "Estimated total". The page states: "All amounts are estimates, except cleaning. I confirm your final quote personally when I'm back from holiday."
- **UR-15 Changing later**: each price type can be switched between "estimate" and "fixed price" with one setting, without code changes.

## 8. Species photos

- **UR-16** Each species has a photo slot. Until a photo is added, a gold skull placeholder shows with "Photos of each species are coming soon".
- **UR-17** Ané supplies photos over time, preferably her own work, and they are added in batches.

## 9. Sending the estimate

- **UR-18** The estimate shows on screen first.
- **UR-19** One button, "Send this estimate to me on WhatsApp", opens WhatsApp to +27 74 524 4250 with the full estimate already typed in: name (if given), species, skull choice, each line, the total and the client's ideas. The client only presses send.
- **UR-19a** The client must fill in their name before the WhatsApp button works. Until then the button is greyed out, with a note asking for their name; tapping it jumps to the name field.
- **UR-20** No email option.

## 10. Privacy and data

- **UR-21** The site is public. It contains **only client-facing prices**. Ané's costs (including what she pays Skull Taxidermists) and margins must never be added to this site or repo.
- **UR-21a** The page is hidden from search engines (`noindex, nofollow`), so only people with the link find it.
- **UR-22** The page stores nothing about clients. Nothing is sent anywhere except through the WhatsApp message the client chooses to send.

## 11. Maintenance

- **UR-23** All prices, the live price list, the WhatsApp number, the holiday date and the estimate/fixed switches live in a single file (`data.js`).
- **UR-24** Prices are copied by hand from Ané's CRM when they change, usually once or twice a year when the cleaning price list changes. The site does not connect to the CRM.
- **UR-25** Hosting is GitHub Pages, at no cost, at **quote.arskulls.com** (a CNAME record `quote` → `queenannie.github.io` in the Axxess DNS zone; the main site arskulls.com stays at Axxess). The old github.io link forwards there. Changes go live a minute or two after they are saved to the repo.

## 12. Devices

- **UR-26** The page must work well on phones (most clients) and on desktop.

## 13. Open items

- Ané to check the Afrikaans wording and species names.
- Ané to supply species photos.
- Decide whether to link to Skull Quote from arskulls.com.
- If the repo is ever deleted, delete the `quote` CNAME record at Axxess too, so nobody else can take over the subdomain.
