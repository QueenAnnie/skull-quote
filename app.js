(function () {
  var D = window.SQ_DATA;

  /* ---------------- Text (English is the default) ---------------- */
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
      cleanNote: "Sodra ek jou skedel ontvang, assesseer ek dit. As dit reeds behoorlik skoongemaak is, val hierdie koste weg. As jou skedel deur Skull Taxidermists skoongemaak is, val die koste ook weg: merk dan die blokkie hieronder.",
      brandon: "My skedel is deur Skull Taxidermists skoongemaak",
      s4: "Versending", shipNone: "Geen versending nodig nie", shipS: "Klein", shipM: "Medium", shipL: "Groot",
      shipNote: "Elke skedel word in sy eie pakkie gestuur. Versending is 'n skatting en hang af van die grootte van die skedel.",
      yourSkulls: "Jou skedels", newSkull: "Nuwe skedel", addSkull: "+ Voeg nog 'n skedel by", skullWord: "Skedel", subtotal: "Subtotaal", removeSkull: "Verwyder", addNote: "Wil jy meer as een skedel laat doen? Voeg hulle een vir een by.",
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
      cleanNote: "Once your skull arrives I assess it. If it was already cleaned properly, this cost falls away. If your skull was cleaned by Skull Taxidermists, the cost also falls away: just tick the box below.",
      brandon: "My skull was cleaned by Skull Taxidermists",
      s4: "Shipping", shipNone: "No shipping needed", shipS: "Small", shipM: "Medium", shipL: "Large",
      shipNote: "Each skull ships in its own parcel. Shipping is an estimate and depends on the size of the skull.",
      yourSkulls: "Your skulls", newSkull: "New skull", addSkull: "+ Add another skull", skullWord: "Skull", subtotal: "Subtotal", removeSkull: "Remove", addNote: "Want more than one skull done? Add them one at a time.",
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
  var lang = "en";
  try { var saved = localStorage.getItem("sq-lang"); if (saved === "en" || saved === "af") lang = saved; } catch (e) {}
  // An order holds one or more skulls, each shipped in its own parcel; name and notes belong to the whole order.
  function newSkull() { return { sp: null, skull: null, brandon: false, addons: {}, finish: {}, ship: "none" }; }
  var S = { skulls: [newSkull()], cur: 0 };
  function K() { return S.skulls[S.cur]; }
  function complete(k) { return k.sp !== null && k.skull !== null; }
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
    sel.value = K().sp === null ? "" : String(K().sp);
  }

  function renderShip() {
    var names = { S: t("shipS"), M: t("shipM"), L: t("shipL") };
    var k = K();
    var html = '<label class="choice"><input type="radio" name="ship" value="none"' + (k.ship === "none" ? " checked" : "") +
      "><span>" + esc(t("shipNone")) + "</span></label>";
    D.shipping.forEach(function (s) {
      html += '<label class="choice"><input type="radio" name="ship" value="' + s.id + '"' + (k.ship === s.id ? " checked" : "") +
        "><span>" + esc(names[s.id]) + '</span><span class="price">' + money(s.price) + "</span></label>";
    });
    $("shipChoices").innerHTML = html;
  }

  function renderAddons() {
    var k = K();
    $("addonChoices").innerHTML = D.addons.filter(function (a) { return !a.hidden; }).map(function (a) {
      return '<label class="choice"><input type="checkbox" data-addon="' + a.id + '"' + (k.addons[a.id] ? " checked" : "") +
        "><span>" + esc(lang === "af" ? a.af : a.en) + '</span><span class="price">' + money(a.price) + "</span></label>";
    }).join("");
  }

  /* ---------------- Quote ---------------- */
  // Lines for one skull (shipping is added once, for the whole order).
  function skullLines(k) {
    var s = D.species[k.sp], L = [], total = 0;
    function add(label, amt, tg) { L.push({ label: label, amt: amt, tag: tg }); total += amt; }

    var a = art(s);
    // Art finishes are folded into one artwork amount, so their prices are never shown separately.
    var chosen = a.extras.filter(function (x) { return k.finish[x.id]; });
    var artTotal = chosen.reduce(function (sum, x) { return sum + x.price; }, a.base);
    var artLabel = chosen.length
      ? t("lArt").replace(/\)$/, ", " + chosen.map(function (x) { return x.label.toLowerCase(); }).join(", ") + ")")
      : t("lArt");
    add(artLabel, artTotal, tag("art"));
    if (k.skull === "source") {
      add(t("lSource"), s[4], tag("sourcing"));
      add(t("lFee"), D.sourcingFee, t("feeTag"));
    }
    if (k.skull === "own" && k.brandon) {
      L.push({ label: t("lCleanSkip"), amt: null, tag: "" });
    } else {
      add(t("lClean"), s[3], t("cleanTag"));
    }
    D.addons.forEach(function (x) { if (k.addons[x.id] && !x.hidden) add(lang === "af" ? x.af : x.en, x.price, tag("addons")); });
    if (k.ship !== "none") {
      var sh = D.shipping.filter(function (x) { return x.id === k.ship; })[0];
      var nm = { S: t("shipS"), M: t("shipM"), L: t("shipL") }[k.ship];
      add(t("lShip") + " (" + t("lSize") + ": " + nm.toLowerCase() + ")", sh.price, tag("shipping"));
    }
    return { lines: L, total: total };
  }

  function skullTitle(k, i) {
    return t("skullWord") + " " + (i + 1) + ": " + spName(D.species[k.sp]) + " (" + (k.skull === "own" ? t("waOwn") : t("waSourced")) + ")";
  }

  function buildOrder() {
    var groups = [], total = 0;
    S.skulls.forEach(function (k, i) {
      if (!complete(k)) return;
      var q = skullLines(k);
      groups.push({ title: skullTitle(k, i), lines: q.lines, total: q.total });
      total += q.total;
    });
    return { groups: groups, total: total };
  }

  function renderTabs() {
    var bar = $("skullBar");
    bar.hidden = S.skulls.length < 2;
    if (bar.hidden) return;
    $("skullTabs").innerHTML = S.skulls.map(function (k, i) {
      var label = (i + 1) + ". " + (k.sp === null ? t("newSkull") : spName(D.species[k.sp]));
      return '<span class="tab' + (i === S.cur ? " on" : "") + '"><button type="button" data-tab="' + i + '">' + esc(label) + "</button>" +
        '<button type="button" class="x" data-remove="' + i + '" aria-label="' + esc(t("removeSkull")) + '">×</button></span>';
    }).join("");
  }

  function row(l) {
    return "<tr><td>" + esc(l.label) + (l.tag ? '<span class="tag">' + esc(l.tag) + "</span>" : "") +
      '</td><td class="amt">' + (l.amt === null ? "-" : money(l.amt)) + "</td></tr>";
  }

  function render() {
    var k = K();
    var has = k.sp !== null;
    var s = has ? D.species[k.sp] : null;
    var canSource = has && s[4] !== null;

    renderTabs();
    $("species").value = has ? String(k.sp) : "";

    // photo
    var img = $("photo");
    $("photoWrap").hidden = !has;
    if (has) {
      img.alt = spName(s);
      img.onerror = function () { img.onerror = null; img.src = PLACEHOLDER; $("photoWrap").querySelector("p").hidden = false; };
      img.onload = function () { if (img.src !== PLACEHOLDER) $("photoWrap").querySelector("p").hidden = true; };
      $("photoWrap").querySelector("p").hidden = false;
      var want = "photos/" + slug(s[0]) + ".jpg";
      if (img.getAttribute("data-want") !== want) { img.setAttribute("data-want", want); img.src = want; }
    }

    $("stepSkull").hidden = !has;
    if (has && !canSource && k.skull === "source") k.skull = null;
    $("sourceChoice").classList.toggle("disabled", !canSource);
    document.querySelector('input[name=skull][value=source]').disabled = !canSource;
    $("noSource").hidden = !has || canSource;
    $("sourceNote").hidden = k.skull !== "source";
    document.querySelectorAll("input[name=skull]").forEach(function (r) { r.checked = r.value === k.skull; });

    var go = complete(k);
    ["stepClean", "stepAddons", "stepShip", "addMore"].forEach(function (id) { $(id).hidden = !go; });
    $("stepFinish").hidden = !go || !TEMP;
    var any = S.skulls.some(complete);
    ["stepNotes", "summary"].forEach(function (id) { $(id).hidden = !any; });
    var n = 0;
    document.querySelectorAll("main .card").forEach(function (c) { var el = c.querySelector(".n"); if (el && !c.hidden) el.textContent = ++n; });

    if (go) {
      if (TEMP) {
        $("finishChoices").innerHTML = art(s).extras.map(function (x) {
          return '<label class="choice"><input type="checkbox" data-finish="' + x.id + '"' + (k.finish[x.id] ? " checked" : "") +
            "><span>" + esc(x.label) + "</span></label>";
        }).join("");
      }
      $("brandonChoice").hidden = k.skull !== "own";
      $("brandon").checked = k.brandon;
      renderAddons();
      renderShip();
    }
    if (!any) return;

    var o = buildOrder(), multi = o.groups.length > 1, html = "";
    o.groups.forEach(function (g) {
      html += '<tr class="grp"><td colspan="2">' + esc(g.title) + "</td></tr>" + g.lines.map(row).join("");
      if (multi) html += '<tr class="sub"><td>' + esc(t("subtotal")) + '</td><td class="amt">' + money(g.total) + "</td></tr>";
    });
    $("lines").innerHTML = html;
    $("totalVal").textContent = money(o.total);

    var hasName = $("name").value.trim() !== "";
    $("needName").hidden = hasName;
    $("wa").classList.toggle("disabled", !hasName);
    $("wa").setAttribute("aria-disabled", hasName ? "false" : "true");
    $("wa").href = hasName ? "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(buildMessage(o)) : "#";
  }

  function buildMessage(o) {
    var name = $("name").value.trim(), notes = $("notes").value.trim(), multi = o.groups.length > 1;
    var m = t("waHello") + "\n\n";
    if (name) m += t("waName") + ": " + name + "\n\n";
    o.groups.forEach(function (g) {
      m += "*" + g.title + "*\n";
      g.lines.forEach(function (l) { m += "- " + l.label + (l.amt === null ? "" : ": " + money(l.amt)) + "\n"; });
      if (multi) m += t("subtotal") + ": " + money(g.total) + "\n";
      m += "\n";
    });
    m += "*" + t("waTotal") + ": " + money(o.total) + "*\n";
    if (notes) m += "\n" + t("waNotes") + ": " + notes + "\n";
    return m;
  }

  function toTop() { $("stepSpecies").scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* ---------------- Events ---------------- */
  document.addEventListener("change", function (e) {
    var el = e.target, k = K();
    if (el.id === "species") { k.sp = el.value === "" ? null : Number(el.value); }
    else if (el.name === "skull") { k.skull = el.value; if (k.skull !== "own") k.brandon = false; }
    else if (el.id === "brandon") { k.brandon = el.checked; }
    else if (el.name === "ship") { k.ship = el.value; }
    else if (el.dataset && el.dataset.addon) { k.addons[el.dataset.addon] = el.checked; }
    else if (el.dataset && el.dataset.finish) { k.finish[el.dataset.finish] = el.checked; }
    else return;
    render();
  });
  document.addEventListener("input", function (e) { if (e.target.id === "name" || e.target.id === "notes") render(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.id === "addSkull") {
      S.skulls.push(newSkull()); S.cur = S.skulls.length - 1; render(); toTop();
    } else if (b.dataset.tab !== undefined) {
      S.cur = Number(b.dataset.tab); render(); toTop();
    } else if (b.dataset.remove !== undefined) {
      var i = Number(b.dataset.remove);
      S.skulls.splice(i, 1);
      if (S.cur >= i && S.cur > 0) S.cur--;
      render();
    }
  });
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
