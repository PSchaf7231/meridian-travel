(function () {
  "use strict";
  var img = function (id, w) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 2000) + "&q=80"; };

  var slides = [
    { eyebrow: "Bernese Oberland · Switzerland", title: "Lauterbrunnen<br />Valley", name: "Lauterbrunnen", country: "Switzerland",
      desc: "Seventy-two waterfalls pour down sheer limestone walls into a meadow valley of timber chalets and alpine trails.", id: "1530122037265-a5f1f91d3b99" },
    { eyebrow: "Kansai · Japan", title: "Kyoto", name: "Kyoto", country: "Japan",
      desc: "Lantern-lit lanes, centuries-old temples and quiet gardens, best discovered slowly with a private local guide.", id: "1493976040374-85c8e12f0c0e" },
    { eyebrow: "Ligurian Coast · Italy", title: "Cinque Terre", name: "Cinque Terre", country: "Italy",
      desc: "Five pastel villages cling to terraced cliffs above the sea, linked by coastal paths, vineyards and harbor-side tables.", id: "1516483638261-f4dbaf036963" },
    { eyebrow: "Cyclades · Greece", title: "Santorini", name: "Santorini", country: "Greece",
      desc: "Whitewashed villages and blue domes above the caldera, where every evening ends with a legendary Aegean sunset.", id: "1613395877344-13d4a8e0d49e" },
    { eyebrow: "Canadian Rockies · Canada", title: "Banff &<br />Lake Louise", name: "Banff", country: "Canada",
      desc: "Turquoise glacial lakes mirrored by jagged peaks, grand mountain lodges and wilderness just beyond the door.", id: "1503614472-8c93d56e92ce" },
    { eyebrow: "Sahara · Morocco", title: "Marrakech &<br />the Sahara", name: "Marrakech", country: "Morocco",
      desc: "Riad courtyards and spice-scented souks, followed by golden dunes and a night beneath the desert stars.", id: "1597212618440-806262de4f6b" }
  ];

  var journeys = [
    { title: "Swiss Alps by Rail", loc: "Lauterbrunnen & Zermatt, Switzerland", cats: ["europe", "adventure"], days: "8 days", price: "From $6,900",
      desc: "Panoramic trains, car-free villages and first-class mountain lodges in the heart of the Alps.", id: "1527668752968-14dc70a27c95", dest: "Switzerland" },
    { title: "Kyoto & Tokyo", loc: "Kyoto & Tokyo, Japan", cats: ["asia"], days: "10 days", price: "From $8,400",
      desc: "Ryokan stays, private temple visits and omakase dinners, balanced with the energy of modern Tokyo.", id: "1545569341-9eb8b30979d9", dest: "Japan" },
    { title: "Porto & the Douro", loc: "Porto & Douro Valley, Portugal", cats: ["europe", "coastal"], days: "8 days", price: "From $6,400",
      desc: "Riverside evenings in Porto, private wine-estate stays in the Douro Valley and Atlantic coastal drives.", id: "1555881400-74d7acaacd8b", dest: "Portugal" },
    { title: "Greek Island Escape", loc: "Santorini, Greece", cats: ["europe", "coastal"], days: "7 days", price: "From $5,800",
      desc: "Caldera-view suites, sunset sailing and secluded beaches on the Aegean.", id: "1613395877344-13d4a8e0d49e", dest: "Greece" },
    { title: "Maldives Overwater", loc: "Maldives", cats: ["asia", "coastal"], days: "7 days", price: "From $9,500",
      desc: "Overwater villas, house-reef snorkeling and barefoot dinners on the sand.", id: "1573843981267-be1999ff37cd", dest: "Maldives" },
    { title: "Rockies & Wilderness", loc: "Banff & Jasper, Canada", cats: ["adventure"], days: "8 days", price: "From $6,200",
      desc: "Glacial lakes, scenic drives and luxury lodges surrounded by the Canadian Rockies.", id: "1561134643-668f9057cce4", dest: "Canada" }
  ];

  var experiences = [
    { title: "Private Stays & Villas", desc: "Handpicked hotels, villas and ryokans chosen for character, comfort and a true sense of place.", id: "1566073771259-6a8506099945" },
    { title: "First-Class & Private Transfers", desc: "Seamless flights, chauffeured arrivals and private boats, arranged door to door.", id: "1436491865332-7a61a109cc05" },
    { title: "Local Guides & Dining", desc: "Trusted local guides and reserved tables at the restaurants worth traveling for.", id: "1414235077428-338989a2e8c0" }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ----- Hero background layers ----- */
  var bg = $("#heroBg");
  slides.forEach(function (s, i) {
    var layer = document.createElement("div");
    layer.className = "bg-layer" + (i === 0 ? " on" : "");
    layer.style.backgroundImage = "url('" + img(s.id, 2200) + "')";
    bg.appendChild(layer);
  });
  var layers = $$(".bg-layer", bg);

  /* ----- Carousel ----- */
  var carousel = $("#carousel");
  slides.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "card" + (i === 0 ? " active" : "");
    b.setAttribute("aria-label", "Show " + s.name + ", " + s.country);
    b.innerHTML = '<img src="' + img(s.id, 600) + '" alt="' + s.name + ', ' + s.country + '" loading="' + (i < 4 ? "eager" : "lazy") + '" />' +
      '<span class="card-label"><small>' + s.country + '</small><strong>' + s.name + '</strong></span>';
    b.addEventListener("click", function () { go(i); });
    carousel.appendChild(b);
  });
  var cards = $$(".card", carousel);
  var current = 0;
  var content = $(".hero-content");
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  $("#counterTotal").textContent = pad(slides.length);

  function go(i) {
    i = (i + slides.length) % slides.length;
    if (i === current) return;
    current = i;
    var s = slides[i];
    layers.forEach(function (l, k) { l.classList.toggle("on", k === i); });
    cards.forEach(function (c, k) { c.classList.toggle("active", k === i); });
    content.classList.add("fading");
    setTimeout(function () {
      $("#heroEyebrow span").textContent = s.eyebrow;
      $("#heroTitle").innerHTML = s.title;
      $("#heroDesc").textContent = s.desc;
      $("#heroPlan").setAttribute("data-dest", s.name + ", " + s.country);
      updateSave();
      content.classList.remove("fading");
    }, 320);
    $("#counterNow").textContent = pad(i + 1);
    var card = cards[i];
    var left = card.offsetLeft - carousel.offsetLeft - 4;
    carousel.scrollTo({ left: left, behavior: "smooth" });
  }
  $("#prevBtn").addEventListener("click", function () { go(current - 1); });
  $("#nextBtn").addEventListener("click", function () { go(current + 1); });

  /* Preload hero images */
  slides.slice(1).forEach(function (s) { var im = new Image(); im.src = img(s.id, 2200); });

  /* ----- Save toggle (local only) ----- */
  var saveBtn = $("#saveBtn");
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem("meridianSaved") || "{}"); } catch (e) { saved = {}; }
  function updateSave() {
    var on = !!saved[current];
    saveBtn.classList.toggle("saved", on);
    saveBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  saveBtn.addEventListener("click", function () {
    saved[current] = !saved[current];
    try { localStorage.setItem("meridianSaved", JSON.stringify(saved)); } catch (e) {}
    updateSave();
    toast(saved[current] ? "Saved " + slides[current].name + " to your list" : "Removed " + slides[current].name);
  });
  updateSave();

  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ----- Mobile menu ----- */
  var menuBtn = $("#menuBtn"), menu = $("#mobileMenu");
  menuBtn.addEventListener("click", function () {
    var open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }); });

  /* ----- Journeys grid ----- */
  var grid = $("#journeyGrid");
  journeys.forEach(function (j) {
    var el = document.createElement("article");
    el.className = "journey";
    el.setAttribute("data-cats", j.cats.join(" "));
    el.innerHTML =
      '<div class="journey-media"><img src="' + img(j.id, 1000) + '" alt="' + j.title + ' · ' + j.loc + '" loading="lazy" />' +
      '<span class="journey-tag">' + j.days + '</span></div>' +
      '<div class="journey-body"><p class="journey-loc">' + j.loc + '</p><h3>' + j.title + '</h3>' +
      '<p class="j-desc">' + j.desc + '</p>' +
      '<div class="journey-meta"><span>Tailored itinerary</span><strong>' + j.price + '</strong></div>' +
      '<button type="button" class="btn-outline" data-open-modal data-dest="' + j.dest + '">Request Itinerary <span aria-hidden="true">↗</span></button></div>';
    grid.appendChild(el);
  });
  $$(".filter").forEach(function (f) {
    f.addEventListener("click", function () {
      $$(".filter").forEach(function (x) { x.classList.remove("active"); });
      f.classList.add("active");
      var key = f.getAttribute("data-filter");
      $$(".journey", grid).forEach(function (j) {
        var cats = j.getAttribute("data-cats").split(" ");
        j.hidden = !(key === "all" || cats.indexOf(key) !== -1);
      });
    });
  });

  /* ----- Experiences ----- */
  var expGrid = $("#expGrid");
  experiences.forEach(function (x) {
    var el = document.createElement("article");
    el.className = "exp";
    el.innerHTML = '<img src="' + img(x.id, 1100) + '" alt="' + x.title + '" loading="lazy" />' +
      '<div class="exp-body"><h3>' + x.title + '</h3><p>' + x.desc + '</p></div>';
    expGrid.appendChild(el);
  });

  /* ----- Modal ----- */
  var modal = $("#modal"), form = $("#inquiryForm"), formWrap = $("#modalForm"), done = $("#modalDone");
  var lastFocus = null;
  function openModal(dest) {
    lastFocus = document.activeElement;
    formWrap.hidden = false; done.hidden = true;
    $("#formError").hidden = true;
    if (dest) $("#modalDest").value = dest;
    modal.hidden = false; modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(function () { var n = form.querySelector('[name="name"]'); if (n) n.focus(); }, 60);
  }
  function closeModal() {
    modal.hidden = true; modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-open-modal]");
    if (opener) { openModal(opener.getAttribute("data-dest") || ""); return; }
    if (e.target.closest("[data-close-modal]")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (modal.hidden && (e.key === "ArrowRight" || e.key === "ArrowLeft") && window.scrollY < window.innerHeight * 0.6) {
      go(current + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), email = form.email.value.trim();
    var ok = name.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $("#formError").hidden = ok;
    if (!ok) return;
    var dest = form.destination.value.trim();
    $("#doneName").textContent = ", " + name.split(" ")[0];
    $("#doneDest").textContent = dest ? " for " + dest : "";
    formWrap.hidden = true; done.hidden = false;
    form.reset();
  });
})();
