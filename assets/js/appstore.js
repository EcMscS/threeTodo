(function () {
  var root = document.documentElement;
  var appId = root.getAttribute("data-ios-app-id");
  var country = root.getAttribute("data-ios-country") || "us";
  if (!appId) return;

  function formatStorePrice(app) {
    if (app.currency === "TWD" && typeof app.price === "number" && isFinite(app.price)) {
      var wholeDollars = Math.abs(app.price - Math.round(app.price)) < 1e-9;
      return new Intl.NumberFormat("en-TW", {
        style: "currency",
        currency: app.currency,
        minimumFractionDigits: wholeDollars ? 0 : 2,
        maximumFractionDigits: wholeDollars ? 0 : 2
      }).format(app.price);
    }
    return app.formattedPrice || "";
  }

  window.__threeTodoAppStore = function (json) {
    if (!json || !json.results || !json.results.length) return;
    var app = json.results[0];

    var priceText = formatStorePrice(app);
    if (priceText) {
      document.querySelectorAll("[data-app-price]").forEach(function (el) {
        el.textContent = priceText;
      });
    }

    if (app.artworkUrl512) {
      document.querySelectorAll("[data-app-icon]").forEach(function (el) {
        if (!el.getAttribute("src")) el.setAttribute("src", app.artworkUrl512);
      });
    }

    if (app.trackViewUrl) {
      document.querySelectorAll("[data-app-store-link]").forEach(function (el) {
        if (!el.getAttribute("href")) el.setAttribute("href", app.trackViewUrl);
      });
    }
  };

  var script = document.createElement("script");
  script.src =
    "https://itunes.apple.com/lookup?id=" +
    encodeURIComponent(appId) +
    "&country=" +
    encodeURIComponent(country) +
    "&callback=__threeTodoAppStore";
  script.async = true;
  document.head.appendChild(script);
})();
