/* ============================================================
   SKULL QUOTE - all prices live in this one file.
   Update a number here, save, and the quote page uses it.
   Only client-facing prices belong here (this repo is public).

   species rows:  [ name, afrikaansName, artPrice, cleaningPrice, skullSourcingEstimate ]
   skullSourcingEstimate = null  ->  I can't source this species.
   ============================================================ */
window.SQ_DATA = {
  whatsapp: "27745244250",
  holidayResumes: "2027-01-09",

  // Is each price an estimate? Change true -> false to show it as a firm price.
  estimate: { art: true, sourcing: true, shipping: true, addons: true, cleaning: false },

  sourcingFee: 300, // non-refundable booking fee, credited if the project completes

  /* ---- WHICH PRICE LIST IS LIVE ----
     "main" = the original art prices (artPrice below), no art extras.
     "temp" = artPrice minus baseDiscount, plus optional art extras (a % of that base).
     To go back to the main prices, change "temp" to "main". Nothing else needs to change. */
  pricing: "temp",
  temp: {
    baseDiscount: 0.20,
    roundTo: 10,
    extras: [
      { id: "texture", en: "Texture",      af: "Tekstuur",  pct: 0.15 },
      { id: "gold",    en: "Gold leaf",    af: "Bladgoud",  pct: 0.075 },
      { id: "crown",   en: "Flower crown", af: "Blomkroon", pct: 0.25 }
    ]
  },

  shipping: [
    { id: "S", price: 300 },
    { id: "M", price: 600 },
    { id: "L", price: 800 }
  ],

  // hidden: true takes an extra off the page for now. Delete it (or set false) to bring it back.
  addons: [
    { id: "care",  en: "Trophy Care 100ml",         af: "Trofeesorg 100ml",         price: 150 },
    { id: "pedS",  en: "Pedestal mount - small",    af: "Staander - klein",         price: 350, hidden: true },
    { id: "pedM",  en: "Pedestal mount - medium",   af: "Staander - medium",        price: 650, hidden: true },
    { id: "pedL",  en: "Pedestal mount - large",    af: "Staander - groot",         price: 750, hidden: true },
    { id: "rush",  en: "Rush fee (queue priority)", af: "Spoedfooi (voorkeur in tou)", price: 1000, hidden: true }
  ],

  species: [
    ["Angora", "Angora", 6000, 1200, 500],
    ["Ankole", "Ankole", 7550, 1510, null],
    ["Baboon", "Bobbejaan", 4000, 1000, 800],
    ["Barbary sheep", "Bergskaap", 7600, 1900, null],
    ["Blesbok/Bontebok", "Blesbok/Bontebok", 4000, 1000, 350],
    ["Buffalo", "Buffel", 8200, 2000, 5000],
    ["Bushbuck", "Bosbok", 4000, 1000, 500],
    ["Bushpig", "Bosvark", 5400, 1200, 1000],
    ["Caracal", "Rooikat", 3200, 800, 1000],
    ["Civet", "Siviet", 3200, 800, 500],
    ["Crocodile", "Krokodil", 8100, 1800, 2000],
    ["Duiker", "Duiker", 2100, 700, 600],
    ["Eland", "Eland", 7000, 1800, 2500],
    ["Elephant", "Olifant", 33750, 7500, 8000],
    ["Fallow Deer", "Damhert", 4125, 1250, 1000],
    ["Gemsbok", "Gemsbok", 4290, 1300, 800],
    ["Genet", "Muskeljaatkat", 2275, 650, 1000],
    ["Giraffe", "Kameelperd", 5850, 1950, 5000],
    ["Hartebees", "Hartebees", 4680, 1300, 600],
    ["Hippo", "Seekoei", 18000, 4500, null],
    ["Hyena (spotted/brown)", "Hiëna (gevlek/bruin)", 4500, 1250, null],
    ["Impala", "Rooibok", 3600, 800, 100],
    ["Jackal", "Jakkals", 2800, 700, 100],
    ["Kudu", "Koedoe", 5850, 1300, 1000],
    ["Lechwe", "Lechwe", 4000, 1000, 1000],
    ["Leopard", "Luiperd", 4995, 1350, null],
    ["Lion", "Leeu", 6480, 1800, null],
    ["Merino", "Merino", 6000, 1200, 500],
    ["Monkey", "Aap", 3400, 850, 500],
    ["Mouflon", "Moeflon", 6000, 1200, 500],
    ["Nguni Cow", "Nguni-koei", 6825, 1750, 500],
    ["Nyala", "Njala", 4875, 1250, 350],
    ["Ostrich", "Volstruis", 2520, 700, 1000],
    ["Porcupine", "Ystervark", 2800, 700, 1000],
    ["Rhebok (common)", "Vaalribbok", 3300, 1100, 1000],
    ["Rhebok (mountain)", "Berg-ribbok", 3300, 1100, 1000],
    ["Rhino", "Renoster", 22500, 4500, null],
    ["Roan Sable", "Bastergemsbok/Swartwitpens", 5375, 1250, 3000],
    ["Roe Deer", "Reebok", 3050, 610, null],
    ["Scimitar", "Simitaarbok", 4195, 839, 800],
    ["Sitatunga", "Sitatunga", 5375, 1250, 1000],
    ["Springbok", "Springbok", 3200, 800, 300],
    ["Steenbok", "Steenbok", 2800, 700, 400],
    ["Tsessebe", "Tsessebe", 4875, 1250, 800],
    ["Warthog", "Vlakvark", 5625, 1250, 500],
    ["Waterbuck", "Waterbok", 5375, 1250, 1500],
    ["Wild Cat", "Vaalboskat", 2925, 750, 600],
    ["Wildebees Black", "Swartwildebees", 5200, 1300, 900],
    ["Wildebees Blue", "Blouwildebees", 5200, 1300, 500],
    ["Zebra", "Sebra", 5200, 1300, 600]
  ]
};
