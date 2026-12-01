(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const imgSrc = (p) => (window.__IMG && window.__IMG[p]) || p;

  /* Hydrate static HTML images */
  $$("[data-bg-img]").forEach(el => { el.style.backgroundImage = `url("${imgSrc(el.dataset.bgImg)}")`; });
  $$("[data-src-img]").forEach(el => { el.src = imgSrc(el.dataset.srcImg); });

  const LANGS = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "zh", name: "中文", flag: "🇨🇳" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "ar", name: "العربية", flag: "🇸🇦", rtl: true },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "ru", name: "Русский", flag: "🇷🇺" },
    { code: "ja", name: "日本語", flag: "🇯🇵" },
    { code: "pt", name: "Português", flag: "🇧🇷" },
    { code: "tr", name: "Türkçe", flag: "🇹🇷" },
    { code: "hi", name: "हिन्दी", flag: "🇮🇳" }
  ];
  const MORE = [
    ["ko","한국어"],["it","Italiano"],["nl","Nederlands"],["id","Bahasa Indonesia"],["vi","Tiếng Việt"],
    ["th","ไทย"],["ms","Bahasa Melayu"],["fa","فارسی"],["ur","اردو"],["bn","বাংলা"],["pl","Polski"],
    ["uk","Українська"],["el","Ελληνικά"],["he","עברית"],["sw","Kiswahili"],["ro","Română"],
    ["sv","Svenska"],["cs","Čeština"],["hu","Magyar"],["ta","தமிழ்"],["gu","ગુજરાતી"]
  ];

  const PRODUCTS = [
    { key: "cumin", cat: "seeds", img: "images/cumin2.jpg", t: "p_cumin", d: "p_cumin_d", purity: "98% – 99.5%", pack: "25 / 50 kg PP or Jute bags", origin: "Gujarat / Rajasthan, India", hs: "HS 0909.31" },
    { key: "mseed", cat: "seeds", img: "images/mustard-seeds.jpg", t: "p_mseed", d: "p_mseed_d", purity: "99% – 99.5%", pack: "25 / 50 kg PP or Jute bags", origin: "Rajasthan, India", hs: "HS 1207.50" },
    { key: "moil",  cat: "oils",  img: "images/mustard-oil.jpg", t: "p_moil", d: "p_moil_d", purity: "Kachi Ghani / Refined", pack: "1L, 5L, 15L, Drums, Flexi-tank", origin: "Rajasthan, India", hs: "HS 1514.91" },
    { key: "cseed", cat: "seeds", img: "images/castor-seeds.jpg", t: "p_cseed", d: "p_cseed_d", purity: "Oil content 46% – 48%", pack: "50 kg PP or Jute bags", origin: "Gujarat, India", hs: "HS 1207.30" },
    { key: "coil",  cat: "oils",  img: "images/castor-oil.jpg", t: "p_coil", d: "p_coil_d", purity: "Commercial / FSG / BP / USP", pack: "Drums, IBC, Flexi-tank", origin: "Gujarat, India", hs: "HS 1515.30" },
    { key: "psy",   cat: "husk",  img: "images/psyllium.jpg", t: "p_psy", d: "p_psy_d", purity: "85% – 99%", pack: "25 kg Paper / HDPE bags", origin: "Gujarat / Rajasthan, India", hs: "HS 1211.90" }
  ];

  const GALLERY = [
    { src: "images/mustard-field.jpg", cat: "farm", cap: "Mustard fields in bloom – North India", big: true },
    { src: "images/cumin.jpg", cat: "products", cap: "Premium cumin seeds" },
    { src: "images/castor-seeds.jpg", cat: "products", cap: "Castor seeds" },
    { src: "images/ship.jpg", cat: "export", cap: "Container shipment to global ports", tall: true },
    { src: "images/black-mustard.jpg", cat: "products", cap: "Black mustard seeds" },
    { src: "images/castor-plant.jpg", cat: "farm", cap: "Castor plantation" },
    { src: "images/spice-market.jpg", cat: "export", cap: "Indian spice trade", big: true },
    { src: "images/psyllium.jpg", cat: "products", cap: "Psyllium husk (Isabgol)" },
    { src: "images/plantago.jpg", cat: "farm", cap: "Plantago ovata – psyllium plant", tall: true },
    { src: "images/mustard-oil.jpg", cat: "products", cap: "Mustard oil & seeds" },
    { src: "images/cumin2.jpg", cat: "products", cap: "Whole cumin seeds" },
    { src: "images/mustard-field2.jpg", cat: "farm", cap: "Mustard harvest season" },
    { src: "images/castor-oil.jpg", cat: "products", cap: "Castor oil" },
    { src: "images/mustard-seeds.jpg", cat: "products", cap: "Mustard seeds close-up" }
  ];
  const CATS = { all: "gal_all", products: "gal_products", farm: "gal_farm", export: "gal_export" };

  let lang = "en", prodCat = "all", galCat = "all", activeSpecKey = "cumin";
  const t = (k) => (window.I18N && I18N[lang] && I18N[lang][k]) || (window.I18N && I18N.en && I18N.en[k]) || "";

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- HUD Pills ---------- */
  function renderHudPills() {
    $("#hudPills").innerHTML = PRODUCTS.map(p =>
      `<button type="button" class="hud-pill" data-hud-key="${p.key}">${t(p.t)}</button>`
    ).join("");
    $$("[data-hud-key]").forEach(btn => {
      btn.addEventListener("click", () => openSpecModal(btn.dataset.hudKey));
    });
  }

  /* ---------- Products + Brochure Table ---------- */
  function renderProducts(cat = prodCat) {
    prodCat = cat;
    const list = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
    $("#productGrid").innerHTML = list.map(p => `
      <article class="product">
        <div class="p-img"><img src="${imgSrc(p.img)}" alt="${t(p.t)}" loading="lazy"><span class="hs">${p.hs}</span></div>
        <div class="p-body">
          <h3>${t(p.t)}</h3>
          <p>${t(p.d)}</p>
          <ul class="specs">
            <li><span>${t("spec_purity")}</span><b>${p.purity}</b></li>
            <li><span>${t("spec_pack")}</span><b>${p.pack}</b></li>
            <li><span>${t("spec_origin")}</span><b>${p.origin}</b></li>
          </ul>
          <div class="p-actions">
            <button type="button" class="btn btn-soft btn-sm" data-spec="${p.key}">Spec Sheet</button>
            <a href="#contact" class="btn btn-dark btn-sm" data-product="${p.key}">${t("btn_enquire")}</a>
          </div>
        </div>
      </article>`).join("");

    $$("[data-product]").forEach(a => a.addEventListener("click", () => {
      $("#productSelect").value = a.dataset.product;
    }));
    $$("[data-spec]").forEach(b => b.addEventListener("click", () => openSpecModal(b.dataset.spec)));
  }

  $$("#prodFilters button").forEach(btn => {
    btn.addEventListener("click", () => {
      $$("#prodFilters button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.pcat);
    });
  });

  function renderBrochureTable() {
    $("#brochureBody").innerHTML = PRODUCTS.map(p => `
      <tr>
        <td><strong>${t(p.t)}</strong></td>
        <td><span class="hs-badge">${p.hs}</span></td>
        <td>${p.purity}</td>
        <td>${p.pack}</td>
        <td>${p.origin}</td>
      </tr>`).join("");
  }

  function renderProductSelect() {
    const sel = $("#productSelect");
    const cur = sel.value;
    sel.innerHTML = PRODUCTS.map(p => `<option value="${p.key}">${t(p.t)} (${p.hs})</option>`).join("");
    if (cur) sel.value = cur;
  }

  /* ---------- Spec Sheet Modal ---------- */
  function openSpecModal(key) {
    const p = PRODUCTS.find(x => x.key === key);
    if (!p) return;
    activeSpecKey = key;
    $("#specImg").src = imgSrc(p.img);
    $("#specImg").alt = t(p.t);
    $("#specHs").textContent = p.hs;
    $("#specTitle").textContent = t(p.t);
    $("#specDesc").textContent = t(p.d);
    $("#specPurity").textContent = p.purity;
    $("#specPack").textContent = p.pack;
    $("#specOrigin").textContent = p.origin;
    $("#specModal").classList.add("open");
  }
  $("#specClose").addEventListener("click", () => $("#specModal").classList.remove("open"));
  $("#specModal").addEventListener("click", (e) => { if (e.target.id === "specModal") $("#specModal").classList.remove("open"); });
  $("#specEnquireBtn").addEventListener("click", () => {
    $("#specModal").classList.remove("open");
    $("#productSelect").value = activeSpecKey;
    $("#contact").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- Print Brochure ---------- */
  $("#printBrochureBtn").addEventListener("click", () => {
    try { window.print(); } catch (e) { showToast("Use Ctrl+P / Cmd+P to save brochure as PDF."); }
  });

  /* ---------- Gallery + Filmstrip Lightbox ---------- */
  let galItems = GALLERY, lbIndex = 0;
  function renderGallery(cat = galCat) {
    galCat = cat;
    $("#galFilters").innerHTML = Object.entries(CATS).map(([k, v]) =>
      `<button type="button" class="${k === cat ? "active" : ""}" data-cat="${k}" data-i18n="${v}">${t(v)}</button>`
    ).join("");
    galItems = cat === "all" ? GALLERY : GALLERY.filter(g => g.cat === cat);
    $("#galleryGrid").innerHTML = galItems.map((g, i) => `
      <figure class="g-item ${cat === "all" && g.big ? "big" : ""} ${cat === "all" && g.tall ? "tall" : ""}" data-i="${i}">
        <img src="${imgSrc(g.src)}" alt="${g.cap}" loading="lazy"><figcaption>${g.cap}</figcaption>
      </figure>`).join("");
    $$("#galFilters button").forEach(b => b.addEventListener("click", () => renderGallery(b.dataset.cat)));
    $$(".g-item").forEach(f => f.addEventListener("click", () => openLb(+f.dataset.i)));
  }

  function renderStrip() {
    $("#lbStrip").innerHTML = galItems.map((g, i) =>
      `<button type="button" class="lb-thumb ${i === lbIndex ? "active" : ""}" data-ti="${i}" aria-label="${g.cap}"><img src="${imgSrc(g.src)}" alt=""></button>`
    ).join("");
    $$("#lbStrip .lb-thumb").forEach(b => b.addEventListener("click", (e) => { e.stopPropagation(); openLb(+b.dataset.ti); }));
  }

  function openLb(i) {
    lbIndex = (i + galItems.length) % galItems.length;
    const g = galItems[lbIndex];
    $("#lbImg").src = imgSrc(g.src);
    $("#lbImg").alt = g.cap;
    $("#lbCap").textContent = g.cap;
    $("#lbCount").textContent = `${lbIndex + 1} / ${galItems.length}`;
    $("#lightbox").classList.add("open");
    renderStrip();
  }
  $("#lbClose").addEventListener("click", () => $("#lightbox").classList.remove("open"));
  $("#lbPrev").addEventListener("click", (e) => { e.stopPropagation(); openLb(lbIndex - 1); });
  $("#lbNext").addEventListener("click", (e) => { e.stopPropagation(); openLb(lbIndex + 1); });
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") $("#lightbox").classList.remove("open"); });

  /* ---------- Marquee ---------- */
  function renderMarquee() {
    const html = PRODUCTS.map(p => `<span>${t(p.t)} · ${p.hs}</span><i>✦</i>`).join("");
    $("#marquee").innerHTML = html + html;
  }

  /* ---------- i18n (11 Languages + Auto-Detect + Google Translate) ---------- */
  function applyLang(code, save = true) {
    if (!window.I18N || !I18N[code]) code = "en";
    lang = code;
    const L = LANGS.find(l => l.code === code);
    document.documentElement.lang = code;
    document.documentElement.dir = L && L.rtl ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $("#langCur").textContent = code.toUpperCase();
    renderProducts(prodCat);
    renderProductSelect();
    renderBrochureTable();
    renderHudPills();
    renderMarquee();
    $$(".lang-menu [data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === code));
    if (save) { try { localStorage.setItem("nx_lang", code); } catch (e) {} }
    resetGoogleTranslate();
  }

  function buildLangMenu() {
    $("#langMenu").innerHTML =
      LANGS.map(l => `<button type="button" data-lang="${l.code}"><span>${l.flag}</span>${l.name}</button>`).join("") +
      `<div class="lang-more"><small data-i18n="more_lang">More languages</small><select id="moreLang"><option value="">🌐 …</option>${
        MORE.map(([c, n]) => `<option value="${c}">${n}</option>`).join("")}</select></div>`;
    $$("#langMenu [data-lang]").forEach(b => b.addEventListener("click", () => {
      applyLang(b.dataset.lang);
      $("#lang").classList.remove("open");
    }));
    $("#moreLang").addEventListener("change", (e) => {
      if (e.target.value) googleTranslate(e.target.value);
      $("#lang").classList.remove("open");
    });
    $("#langBtn").addEventListener("click", (e) => { e.stopPropagation(); $("#lang").classList.toggle("open"); });
    $("#langMenu").addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", () => $("#lang").classList.remove("open"));
  }

  function detectLang() {
    let saved = null;
    try { saved = localStorage.getItem("nx_lang"); } catch (e) {}
    if (saved && window.I18N && I18N[saved]) return saved;
    const prefs = navigator.languages || [navigator.language || "en"];
    for (const p of prefs) {
      const c = p.toLowerCase().split("-")[0];
      if (window.I18N && I18N[c]) return c;
    }
    return "en";
  }

  let gtLoaded = false, gtPending = null;
  window.gtInit = function () {
    if (window.google && google.translate) {
      new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
      gtLoaded = true;
      if (gtPending) { const c = gtPending; gtPending = null; setTimeout(() => googleTranslate(c), 600); }
    }
  };
  function googleTranslate(code) {
    if (lang !== "en") applyLang("en", false);
    if (!gtLoaded) {
      gtPending = code;
      if (!document.getElementById("gtScript")) {
        const s = document.createElement("script"); s.id = "gtScript";
        s.src = "https://translate.google.com/translate_a/element.js?cb=gtInit";
        document.body.appendChild(s);
      }
      return;
    }
    const combo = document.querySelector(".goog-te-combo");
    if (combo) { combo.value = code; combo.dispatchEvent(new Event("change")); $("#langCur").textContent = code.toUpperCase(); }
    else setTimeout(() => googleTranslate(code), 500);
  }
  function resetGoogleTranslate() {
    const combo = document.querySelector(".goog-te-combo");
    if (combo && combo.value) {
      combo.value = ""; combo.dispatchEvent(new Event("change"));
      try { document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/"; } catch (e) {}
    }
  }

  /* ---------- Contact Details ---------- */
  function fillContact() {
    const S = window.SITE || {};
    $$(".js-email").forEach(a => { a.textContent = S.email; a.href = "mailto:" + S.email; });
    $$(".js-email-txt").forEach(s => { s.textContent = S.email; });
    $$(".js-phone").forEach(a => { a.textContent = S.phone; a.href = "https://wa.me/" + S.whatsapp; });
    $$(".js-phone-txt").forEach(s => { s.textContent = S.phone; });
    $$(".js-addr").forEach(s => { s.textContent = S.address; });
    $$(".js-wa").forEach(a => { a.href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent("Hello NexoraExim, I am interested in your export commodities."); });
  }

  /* ---------- RFQ Form + Copy + WhatsApp ---------- */
  function buildRfqText() {
    const d = Object.fromEntries(new FormData($("#enquiryForm")));
    const prod = PRODUCTS.find(p => p.key === d.product) || PRODUCTS[0];
    const prodName = `${I18N.en[prod.t]} (${prod.hs})`;
    return `NEXORAEXIM EXPORT RFQ\nName: ${d.name || "-"}\nCompany: ${d.company || "-"}\nCountry: ${d.country || "-"}\nEmail: ${d.email || "-"}\nPhone: ${d.phone || "-"}\nProduct: ${prodName}\nQuantity (MT): ${d.qty || "-"}\nIncoterm: ${d.incoterm || "CIF"}\nLanguage: ${lang.toUpperCase()}\nMessage: ${d.message || "-"}`;
  }

  $("#enquiryForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const d = Object.fromEntries(new FormData(f));
    const prod = PRODUCTS.find(p => p.key === d.product) || PRODUCTS[0];
    const prodName = I18N.en[prod.t] || d.product;
    const S = window.SITE || {};
    const body = buildRfqText();
    if (S.formspreeId) {
      try {
        await fetch("https://formspree.io/f/" + S.formspreeId, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ ...d, product: prodName, language: lang })
        });
      } catch (err) { /* fallback handled silently */ }
    } else {
      window.location.href = `mailto:${S.email}?subject=${encodeURIComponent("Export RFQ: " + prodName + " – " + d.country)}&body=${encodeURIComponent(body)}`;
    }
    $("#formOk").classList.add("show");
    showToast("Enquiry prepared successfully!");
    f.reset();
  });

  $("#waSendBtn").addEventListener("click", () => {
    const S = window.SITE || {};
    const url = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(buildRfqText());
    window.open(url, "_blank", "noopener");
  });

  $("#copyRfqBtn").addEventListener("click", async () => {
    const txt = buildRfqText();
    try {
      await navigator.clipboard.writeText(txt);
      showToast("RFQ summary copied to clipboard!");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); showToast("RFQ summary copied!"); } catch (err) {}
      document.body.removeChild(ta);
    }
  });

  /* ---------- Credits Modal ---------- */
  $("#creditsBtn").addEventListener("click", () => $("#creditsModal").classList.add("open"));
  $("#creditsClose").addEventListener("click", () => $("#creditsModal").classList.remove("open"));
  $("#creditsModal").addEventListener("click", (e) => { if (e.target.id === "creditsModal") $("#creditsModal").classList.remove("open"); });

  /* ---------- Keyboard Shortcuts ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("#lightbox").classList.remove("open");
      $("#specModal").classList.remove("open");
      $("#creditsModal").classList.remove("open");
    }
    if ($("#lightbox").classList.contains("open")) {
      if (e.key === "ArrowLeft") openLb(lbIndex - 1);
      if (e.key === "ArrowRight") openLb(lbIndex + 1);
    }
  });

  /* ---------- Hero Slider, Scroll Progress & Menu ---------- */
  const slides = $$(".slide"); let si = 0;
  setInterval(() => {
    slides[si].classList.remove("active");
    si = (si + 1) % slides.length;
    slides[si].classList.add("active");
  }, 5500);

  window.addEventListener("scroll", () => {
    $("#header").classList.toggle("scrolled", window.scrollY > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("#progressBar").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  });

  $("#burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  $$("#nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ---------- Scroll Reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.1 });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderGallery();
  buildLangMenu();
  fillContact();
  applyLang(detectLang());
})();
