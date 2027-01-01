(function () {
  "use strict";
  var S = window.STORE || {};
  var grid = document.getElementById("product-grid");
  var modal = document.getElementById("modal");
  var walletGlobal = document.getElementById("wallet-address");
  var contactLink = document.getElementById("contact-link");
  var paySupport = document.getElementById("pay-support");

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (err) { /* ignore */ }
    document.body.removeChild(area);
  }

  function tierLabel(product, tier) {
    return product.name + " — " + tier.label;
  }

  function openCheckout(product, tier) {
    document.getElementById("modal-title").textContent = tierLabel(product, tier);
    document.getElementById("modal-desc").textContent = tier.desc;
    document.getElementById("pay-network").textContent = S.network || "TRON (TRC-20)";
    document.getElementById("pay-amount").textContent = tier.price + " USDT";
    document.getElementById("pay-wallet").textContent = S.wallet;
    document.getElementById("pay-support").textContent = S.supportTelegram || "تيليجرام";
    document.getElementById("pay-support").href = S.supportUrl || "#";
    document.getElementById("pay-qr").src =
      "https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=" + encodeURIComponent(S.wallet);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCheckout() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderProducts() {
    (S.products || []).forEach(function (product) {
      var card = el("article", "card");
      if (product.badge) card.appendChild(el("span", "card-badge", product.badge));
      card.appendChild(el("h3", null, product.name));
      if (product.nameAr) card.appendChild(el("div", "name-ar", product.nameAr));
      card.appendChild(el("p", "summary", product.summary));

      var list = el("ul", "features");
      (product.features || []).forEach(function (feature) {
        list.appendChild(el("li", null, feature));
      });
      card.appendChild(list);

      var tiers = el("div", "tiers");
      (product.tiers || []).forEach(function (tier) {
        var row = el("div", "tier");
        var info = el("div", "tier-info");
        info.appendChild(el("strong", null, tier.label));
        info.appendChild(el("small", null, tier.desc));
        var priceWrap = el("div", "tier-price");
        priceWrap.appendChild(el("b", null, "$" + tier.price + " / " + tier.price + " USDT"));
        var buy = el("button", "btn btn-gold btn-small", "اشترِ الآن");
        buy.type = "button";
        buy.addEventListener("click", function () { openCheckout(product, tier); });
        priceWrap.appendChild(buy);
        row.appendChild(info);
        row.appendChild(priceWrap);
        tiers.appendChild(row);
      });
      card.appendChild(tiers);
      grid.appendChild(card);
    });
  }

  if (walletGlobal) walletGlobal.textContent = S.wallet || "";
  if (contactLink) {
    contactLink.href = S.supportUrl || "#";
    contactLink.textContent = "تواصل عبر تيليجرام " + (S.supportTelegram || "");
  }
  if (paySupport) paySupport.href = S.supportUrl || "#";
  var payBot = document.getElementById("pay-bot");
  if (payBot) { payBot.href = S.botUrl || "#"; payBot.textContent = S.botTelegram || "@AlphaGoldKitsBot"; }
  var sellLink = document.getElementById("sellhub-link");
  if (sellLink && S.sellhubUrl) sellLink.href = S.sellhubUrl;
  var botLink = document.getElementById("bot-link");
  if (botLink) { botLink.href = S.botUrl || "#"; botLink.textContent = "اشترِ آلياً عبر " + (S.botTelegram || "@AlphaGoldKitsBot"); }
  document.getElementById("year").textContent = new Date().getFullYear();

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.dataset && target.dataset.copy === "wallet") {
      copyText(S.wallet || "").then(function () {
        var old = target.textContent;
        target.textContent = "تم النسخ ✓";
        setTimeout(function () { target.textContent = old; }, 1500);
      });
    }
    if (target.id === "modal-close" || target === modal) closeCheckout();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeCheckout();
  });

  renderProducts();
})();
