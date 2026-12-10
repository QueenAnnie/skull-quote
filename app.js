(function () {
  var D = window.SQ_DATA;

  /* ---------------- Text (Afrikaans is the default) ---------------- */
  var T = {
    af: {
      title: "Skull Quote",
      intro: "Kies jou spesie en bou jou eie skatting vir 'n handgeverfde skedel. Ek bevestig jou finale kwotasie persoonlik.",
      holiday: "Ek is tans met vakansie en hervat eers na {date}.",
      s1: "Kies jou spesie", pick: "Kies 'n spesie...",
      photoNote: "Foto's van elke spesie volg binnekort.",
      sFinish: "Kunsafwerking (opsioneel)", finishNote: "Kies enige ekstra afwerking vir jou kunswerk. Dit word by jou kunswerk se skatting ingesluit.",
      s2: "Die skedel", ownSkull: "Ek het my eie skedel", sourceSkull: "Spoor asseblief 'n skedel vir my op",
      noSource: "Ek kan ongelukkig nie hierdie spesie opspoor nie. Jy sal jou eie skedel moet hê.",
      sourceNote: "Opspoor: die werklike koste van die skedel plus 'n nie-terugbetaalbare bespreekingsfooi van R300 (aan jou gekrediteer as die projek voltooi word). Die skedelkoste hier is net 'n skatting.",
      s3: "Skoonmaak",
      cleanIntro: "Elke kwotasie sluit skoonmaak in.",
      cleanNote: "Sodra ek jou skedel ontvang, assesseer ek dit. As dit reeds behoorlik skoongemaak is, val hierdie koste weg.",
      brandon: "My skedel is deur Skull Taxidermists skoongemaak",
      s4: "Versending", shipNone: "Geen versending nodig nie", shipS: "Klein", shipM: "Medium", shipL: "Groot",
      shipNote: "Versendingskoste is 'n skatting en hang af van die grootte van die skedel.",
      s5: "Ekstras (opsioneel)",
      s6: "Jou besonderhede", namePh: "Jou naam en van (verpligtend)", needName: "Vul asseblief jou naam in sodat jy jou skatting kan stuur.", notesPh: "Enige idees of 'n kunsstyl wat jy in gedagte het?",
      sumTitle: "Jou skatting", total: "Geskatte totaal",
      disclaimer: "Alle bedrae is skattings, behalwe skoonmaak. Ek bevestig jou finale kwotasie persoonlik wanneer ek terug is van vakansie.",
      sendWa: "Stuur hierdie skatting aan my op WhatsApp",
      waNote: "Dit maak WhatsApp oop met jou skatting reeds ingevul. Jy hoef net te stuur.",
      lArt: "Kunswerk (handgeverf)", lSource: "Skedel opspoor", lFee: "Bespreekingsfooi vir opspoor",
      lClean: "Skoonmaak", lCleanSkip: "Skoonmaak: nie nodig nie (Skull Taxidermists)",
      lShip: "Versending", lSize: "grootte",
      est: "skatting", firm: "vas prys",
      cleanTag: "kan wegval na assessering", feeTag: "nie-terugbetaalbaar, gekrediteer by voltooiing",
      waHello: "Hallo Ané, ek het 'n skatting op Skull Quote gebou:",
      waName: "Naam", waSpecies: "Spesie", waSkull: "Skedel", waOwn: "my eie", waSourced: "opgespoor deur jou",
      waTotal: "Geskatte totaal", waNotes: "Idees/notas", dateFmt: "{d} {m}",
      months: ["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"]
    },
    en: {
      title: "Skull Quote",
      intro: "Pick your species and build your own estimate for a hand-painted skull. I confirm your final quote personally.",
      holiday: "I'm currently on holiday and will only resume after {date}.",
      s1: "Choose your species", pick: "Choose a species...",
      photoNote: "Photos of each species are coming soon.",
      sFinish: "Art finishes (optional)", finishNote: "Choose any extra finishes for your artwork. They are included in your artwork estimate.",
      s2: "The skull", ownSkull: "I have my own skull", sourceSkull: "Please source a skull for me",
      noSource: "Unfortunately I can't source this species. You'll need to have your own skull.",
      sourceNote: "Sourcing: the actual cost of the skull plus a non-refundable booking fee of R300 (credited to you if the project is completed). The skull cost here is only an estimate.",
      s3: "Cleaning",
      cleanIntro: "Every quote includes cleaning.",
      cleanNote: "Once your skull arrives I assess it. If it was already cleaned properly, this cost falls away.",
      brandon: "My skull was cleaned by Skull Taxidermists",
      s4: "Shipping", shipNone: "No shipping needed", shipS: "Small", shipM: "Medium", shipL: "Large",
      shipNote: "Shipping is an estimate and depends on the size of the skull.",
      s5: "Extras (optional)",
      s6: "Your details", namePh: "Your name and surname (required)", needName: "Please fill in your name so you can send your estimate.", notesPh: "Any ideas or an art style you have in mind?",
      sumTitle: "Your estimate", total: "Estimated total",
      disclaimer: "All amounts are estimates, except cleaning. I confirm your final quote personally when I'm back from holiday.",
      sendWa: "Send this estimate to me on WhatsApp",
      waNote: "This opens WhatsApp with your estimate already filled in. You just need to hit send.",
      lArt: "Artwork (hand-painted)", lSource: "Sourcing the skull", lFee: "Sourcing booking fee",
      lClean: "Cleaning", lCleanSkip: "Cleaning: not needed (Skull Taxidermists)",
      lShip: "Shipping", lSize: "size",
      est: "estimate", firm: "fixed price",
      cleanTag: "may fall away after assessment", feeTag: "non-refundable, credited on completion",
      waHello: "Hi Ané, I built an estimate on Skull Quote:",
      waName: "Name", waSpecies: "Species", waSkull: "Skull", waOwn: "my own", waSourced: "sourced by you",
      waTotal: "Estimated total", waNotes: "Ideas/notes", dateFmt: "{d} {m}",
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"]
    }
  };

  /* ---------------- State ---------------- */
  var lang = "af";
  try { var saved = localStorage.getItem("sq-lang"); if (saved === "en" || saved === "af") lang = saved; } catch (e) {}
  var S = { sp: null, skull: null, brandon: false, ship: "none", addons: {}, finish: {} };
  var TEMP = D.pricing === "temp";

  // Art price for a species: the main price, or (temp) a discounted base plus % extras.
  function art(s) {
    if (!TEMP) return { base: s[2], extras: [] };
    var r = D.temp.roundTo || 1, rnd = function (x) { return Math.round(x / r) * r; };
    var base = rnd(s[2] * (1 - D.temp.baseDiscount));
    return { base: base, extras: D.temp.extras.map(function (x) {
      return { id: x.id, label: lang === "af" ? x.af : x.en, price: rnd(base * x.pct) };
    }) };
  }

  var $ = function (id) { return document.getElementById(id); };
  var t = function (k) { return T[lang][k]; };
  var money = function (n) { return "R " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tag = function (kind) { return D.estimate[kind] ? t("est") : t("firm"); };

  var PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#0f0f0f"/>' +
    '<g fill="none" stroke="#cfccb6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".8">' +
    '<path d="M100 28c-34 0-58 24-58 56 0 20 9 34 22 43v21h72v-21c13-9 22-23 22-43 0-32-24-56-58-56z"/>' +
    '<circle cx="76" cy="92" r="13"/><circle cx="124" cy="92" r="13"/><path d="M100 110l-8 18h16z"/>' +
    '<path d="M82 148v16M100 148v16M118 148v16"/></g></svg>');

  function slug(name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function spName(s) { return lang === "af" ? s[1] : s[0]; }

  /* ---------------- Static text ---------------- */
  function applyText() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll("[data-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-ph")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    $("brandonLabel").innerHTML = esc(t("brandon")) + ' (<a href="https://skulltaxidermists.co.za" target="_blank" rel="noopener" style="text-decoration:underline">skulltaxidermists.co.za</a>)';
    renderHoliday();
    renderSpeciesList();
    renderShip();
    renderAddons();
    render();
  }

  function renderHoliday() {
    var d = new Date(D.holidayResumes + "T00:00:00");
    var box = $("holiday");
    if (isNaN(d) || new Date() > new Date(d.getTime() + 86400000)) { box.hidden = true; return; }
    box.hidden = false;
    var txt = t("dateFmt").replace("{d}", d.getDate()).replace("{m}", t("months")[d.getMonth()]);
    box.textContent = t("holiday").replace("{date}", txt);
  }

  function renderSpeciesList() {
    var sel = $("species");
    var list = D.species.map(function (s, i) { return { i: i, n: spName(s) }; })
      .sort(function (a, b) { return a.n.localeCompare(b.n, lang); });
    sel.innerHTML = '<option value="">' + esc(t("pick")) + "</option>" +
      list.map(function (o) { return '<option value="' + o.i + '">' + esc(o.n) + "</option>"; }).join("");
    sel.value = S.sp === null ? "" : String(S.sp);
  }

  function renderShip() {
    var names = { S: t("shipS"), M: t("shipM"), L: t("shipL") };
    var html = '<label class="choice"><input type="radio" name="ship" value="none"' + (S.ship === "none" ? " checked" : "") +
      "><span>" + esc(t("shipNone")) + "</span></label>";
    D.shipping.forEach(function (s) {
      html += '<label class="choice"><input type="radio" name="ship" value="' + s.id + '"' + (S.ship === s.id ? " checked" : "") +
        "><span>" + esc(names[s.id]) + '</span><span class="price">' + money(s.price) + "</span></label>";
    });
    $("shipChoices").innerHTML = html;
  }

  function renderAddons() {
    $("addonChoices").innerHTML = D.addons.filter(function (a) { return !a.hidden; }).map(function (a) {
      return '<label class="choice"><input type="checkbox" data-addon="' + a.id + '"' + (S.addons[a.id] ? " checked" : "") +
        "><span>" + esc(lang === "af" ? a.af : a.en) + '</span><span class="price">' + money(a.price) + "</span></label>";
    }).join("");
  }

  /* ---------------- Quote ---------------- */
  function buildLines() {
    var s = D.species[S.sp], L = [], total = 0;
    function add(label, amt, tg) { L.push({ label: label, amt: amt, tag: tg }); total += amt; }

    var a = art(s);
    // Art finishes are folded into one artwork amount, so their prices are never shown separately.
    var chosen = a.extras.filter(function (x) { return S.finish[x.id]; });
    var artTotal = chosen.reduce(function (sum, x) { return sum + x.price; }, a.base);
    var artLabel = chosen.length
      ? t("lArt").replace(/\)$/, ", " + chosen.map(function (x) { return x.label.toLowerCase(); }).join(", ") + ")")
      : t("lArt");
    add(artLabel, artTotal, tag("art"));
    if (S.skull === "source") {
      add(t("lSource"), s[4], tag("sourcing"));
      add(t("lFee"), D.sourcingFee, t("feeTag"));
    }
    if (S.skull === "own" && S.brandon) {
      L.push({ label: t("lCleanSkip"), amt: null, tag: "" });
    } else {
      add(t("lClean"), s[3], t("cleanTag"));
    }
    if (S.ship !== "none") {
      var sh = D.shipping.filter(function (x) { return x.id === S.ship; })[0];
      var nm = { S: t("shipS"), M: t("shipM"), L: t("shipL") }[S.ship];
      add(t("lShip") + " (" + t("lSize") + ": " + nm.toLowerCase() + ")", sh.price, tag("shipping"));
    }
    D.addons.forEach(function (a) { if (S.addons[a.id] && !a.hidden) add(lang === "af" ? a.af : a.en, a.price, tag("addons")); });
    return { lines: L, total: total };
  }

  function render() {
    var has = S.sp !== null;
    var s = has ? D.species[S.sp] : null;
    var canSource = has && s[4] !== null;

    // photo
    var img = $("photo");
    $("photoWrap").hidden = !has;
    if (has) {
      img.alt = spName(s);
      img.onerror = function () { img.onerror = null; img.src = PLACEHOLDER; $("photoWrap").querySelector("p").hidden = false; };
      img.onload = function () { if (img.src !== PLACEHOLDER) $("photoWrap").querySelector("p").hidden = true; };
      $("photoWrap").querySelector("p").hidden = false;
      img.src = "photos/" + slug(s[0]) + ".jpg";
    }

    $("stepSkull").hidden = !has;
    if (has && !canSource && S.skull === "source") S.skull = null;
    $("sourceChoice").classList.toggle("disabled", !canSource);
    document.querySelector('input[name=skull][value=source]').disabled = !canSource;
    $("noSource").hidden = !has || canSource;
    $("sourceNote").hidden = S.skull !== "source";
    document.querySelectorAll("input[name=skull]").forEach(function (r) { r.checked = r.value === S.skull; });

    var go = has && S.skull !== null;
    ["stepClean", "stepShip", "stepAddons", "stepNotes", "summary"].forEach(function (id) { $(id).hidden = !go; });
    $("stepFinish").hidden = !go || !TEMP;
    var n = 0;
    document.querySelectorAll("main .card").forEach(function (c) { var el = c.querySelector(".n"); if (el && !c.hidden) el.textContent = ++n; });
    if (!go) return;

    if (TEMP) {
      $("finishChoices").innerHTML = art(s).extras.map(function (x) {
        return '<label class="choice"><input type="checkbox" data-finish="' + x.id + '"' + (S.finish[x.id] ? " checked" : "") +
          "><span>" + esc(x.label) + "</span></label>";
      }).join("");
    }

    $("brandonChoice").hidden = S.skull !== "own";
    $("brandon").checked = S.brandon;

    var q = buildLines();
    $("lines").innerHTML = q.lines.map(function (l) {
      return "<tr><td>" + esc(l.label) + (l.tag ? '<span class="tag">' + esc(l.tag) + "</span>" : "") +
        '</td><td class="amt">' + (l.amt === null ? "-" : money(l.amt)) + "</td></tr>";
    }).join("");
    $("totalVal").textContent = money(q.total);
    var hasName = $("name").value.trim() !== "";
    $("needName").hidden = hasName;
    $("wa").classList.toggle("disabled", !hasName);
    $("wa").setAttribute("aria-disabled", hasName ? "false" : "true");
    $("wa").href = hasName ? "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(buildMessage(q)) : "#";
  }

  function buildMessage(q) {
    var s = D.species[S.sp], name = $("name").value.trim(), notes = $("notes").value.trim();
    var m = t("waHello") + "\n\n";
    if (name) m += t("waName") + ": " + name + "\n";
    m += t("waSpecies") + ": " + spName(s) + "\n";
    m += t("waSkull") + ": " + (S.skull === "own" ? t("waOwn") : t("waSourced")) + "\n\n";
    q.lines.forEach(function (l) { m += "- " + l.label + (l.amt === null ? "" : ": " + money(l.amt)) + "\n"; });
    m += "\n" + t("waTotal") + ": " + money(q.total) + "\n";
    if (notes) m += "\n" + t("waNotes") + ": " + notes + "\n";
    return m;
  }

  /* ---------------- Events ---------------- */
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.id === "species") { S.sp = el.value === "" ? null : Number(el.value); }
    else if (el.name === "skull") { S.skull = el.value; if (S.skull !== "own") S.brandon = false; }
    else if (el.id === "brandon") { S.brandon = el.checked; }
    else if (el.name === "ship") { S.ship = el.value; }
    else if (el.dataset && el.dataset.addon) { S.addons[el.dataset.addon] = el.checked; }
    else if (el.dataset && el.dataset.finish) { S.finish[el.dataset.finish] = el.checked; }
    else return;
    render();
  });
  document.addEventListener("input", function (e) { if (e.target.id === "name" || e.target.id === "notes") render(); });
  // The WhatsApp button only works once a name is filled in.
  $("wa").addEventListener("click", function (e) {
    if ($("name").value.trim() !== "") return;
    e.preventDefault();
    $("name").scrollIntoView({ behavior: "smooth", block: "center" });
    $("name").focus();
  });
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("sq-lang", lang); } catch (e) {}
      applyText();
    });
  });

  applyText();
})();
