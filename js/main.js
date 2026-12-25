(function () {
  const $ = (sel) => document.querySelector(sel);
  const STORAGE_KEY = "gilam-lang";

  let lang = localStorage.getItem(STORAGE_KEY) || "uz";
  let activeCategory = "all";

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.uz[key] || key;
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

  function formatPrice(n) {
    return Math.round(n).toLocaleString("ru-RU").replace(/\u00a0/g, " ") + " " + SHOP.currency[lang];
  }

  function telegramLink(text) {
    return `https://t.me/${SHOP.telegram}?text=${encodeURIComponent(text)}`;
  }

  // ---------- Til ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll(".lang__btn").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    document.title = lang === "ru" ? "Gilam Dokoni — качественные ковры" : "Gilam Dokoni — sifatli gilamlar";
    renderFilters();
    renderProducts();
    renderCalcOptions();
    updateCalc();
  }

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem(STORAGE_KEY, lang);
      applyLang();
    });
  });

  // ---------- Katalog ----------
  function renderFilters() {
    $("#filters").innerHTML = CATEGORIES.map((c) =>
      `<button class="filter${c === activeCategory ? " is-active" : ""}" data-cat="${c}">${t("cat." + c)}</button>`
    ).join("");
  }

  $("#filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderFilters();
    renderProducts();
  });

  function productArt(p) {
    return p.image ? `<img src="${p.image}" alt="${p.name[lang]}" loading="lazy">` : carpetSVG(p.colors, p.pattern);
  }

  function renderProducts() {
    const list = PRODUCTS.filter((p) => activeCategory === "all" || p.category === activeCategory);
    $("#productGrid").innerHTML = list.map((p) => `
      <article class="card" data-id="${p.id}">
        <div class="card__art">${productArt(p)}</div>
        <div class="card__body">
          <span class="card__tag">${t("cat." + p.category)}</span>
          <h3>${p.name[lang]}</h3>
          <p class="card__price">${formatPrice(p.price)} <small>${t("product.perM2")}</small></p>
          <button class="btn btn--small" data-more="${p.id}">${t("product.more")}</button>
        </div>
      </article>`).join("");
  }

  $("#productGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openModal(+card.dataset.id);
  });

  // ---------- Modal ----------
  const modal = $("#modal");

  function openModal(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    $("#modalArt").innerHTML = productArt(p);
    $("#modalTitle").textContent = p.name[lang];
    $("#modalDesc").textContent = p.desc[lang];
    $("#modalSpecs").innerHTML =
      `<li><b>${t("product.material")}:</b> ${p.material[lang]}</li>` +
      `<li><b>${t("product.sizes")}:</b> ${p.sizes}</li>`;
    $("#modalPrice").innerHTML = `${formatPrice(p.price)} <small>${t("product.perM2")}</small>`;
    $("#modalOrder").href = telegramLink(fill(t("msg.order"), { name: p.name[lang] }));
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  // ---------- Kalkulyator ----------
  function renderCalcOptions() {
    const sel = $("#calcProduct");
    const prev = sel.value;
    sel.innerHTML = PRODUCTS.map((p) =>
      `<option value="${p.id}">${p.name[lang]} — ${formatPrice(p.price)} ${t("product.perM2")}</option>`
    ).join("");
    if (prev) sel.value = prev;
  }

  function updateCalc() {
    const p = PRODUCTS.find((x) => x.id === +$("#calcProduct").value) || PRODUCTS[0];
    const w = parseFloat($("#calcWidth").value) || 0;
    const l = parseFloat($("#calcLength").value) || 0;
    const area = Math.round(w * l * 100) / 100;
    const total = area * p.price;
    const unit = lang === "ru" ? "м²" : "m²";
    $("#calcArea").textContent = `${area} ${unit}`;
    $("#calcTotal").textContent = area > 0 ? formatPrice(total) : "—";
    $("#calcOrder").href = telegramLink(fill(t("msg.calc"), {
      name: p.name[lang], w, l, area, total: formatPrice(total)
    }));
  }

  ["#calcProduct", "#calcWidth", "#calcLength"].forEach((s) => $(s).addEventListener("input", updateCalc));

  // ---------- Aloqa ----------
  if (SHOP.phone) {
    $("#contactPhone").textContent = SHOP.phone;
    $("#contactPhone").href = "tel:" + SHOP.phone.replace(/\s/g, "");
  } else {
    $("#contactPhone").closest("li").remove();
  }
  $("#contactTelegram").textContent = "@" + SHOP.telegram;
  $("#contactTelegram").href = "https://t.me/" + SHOP.telegram;

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = fill(t("msg.callback"), {
      name: $("#formName").value.trim(),
      phone: $("#formPhone").value.trim(),
      message: $("#formMessage").value.trim() || "—"
    });
    window.open(telegramLink(text), "_blank", "noopener");
    e.target.reset();
  });

  // ---------- Mobil menyu ----------
  const burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false); }
  });

  // ---------- Dekorativ rasmlar ----------
  $("#heroArt").innerHTML = carpetSVG(PRODUCTS[0].colors, "medallion");
  $("#aboutArt").innerHTML = carpetSVG(PRODUCTS[4].colors, "geometric");
  $("#year").textContent = new Date().getFullYear();

  applyLang();
})();
