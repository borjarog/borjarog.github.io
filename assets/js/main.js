(function () {
  var root = document.documentElement;
  var meta = {
    en: {
      title: "Borja Rodrigo Garrido · Data Science",
      description: "Data Science graduate (UPV, 2026) based in Valencia. ETL and BI experience at Minsait (Indra) and an explainable machine learning thesis on 2.6M Spanish Labour Force Survey records."
    },
    va: {
      title: "Borja Rodrigo Garrido · Ciència de Dades",
      description: "Graduat en Ciència de Dades (UPV, 2026) a València. Experiència en ETL i BI a Minsait (Indra) i un TFG de machine learning explicable sobre 2,6 milions de registres de l'EPA."
    },
    es: {
      title: "Borja Rodrigo Garrido · Ciencia de Datos",
      description: "Graduado en Ciencia de Datos (UPV, 2026) en Valencia. Experiencia en ETL y BI en Minsait (Indra) y un TFG de machine learning explicable sobre 2,6 millones de registros de la EPA."
    }
  };

  function setLang(lang, save) {
    root.dataset.lang = lang;
    root.lang = lang === "va" ? "ca-ES-valencia" : lang;
    document.title = meta[lang].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", meta[lang].description);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
    });
    if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
    var t = document.getElementById("theme-toggle");
    if (t) t.setAttribute("aria-label", { es: "Cambiar entre modo claro y oscuro", va: "Canvia entre el mode clar i el fosc", en: "Switch between light and dark mode" }[lang]);
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.setLang, true); });
  });
  setLang(meta[root.dataset.lang] ? root.dataset.lang : "en");

  // Light / dark toggle. Without a saved choice the page follows the system setting.
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === "dark" : dark.matches;
  }
  function syncThemeColor() {
    var c = isDark() ? "#0f1012" : "#f7f7f5";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.setAttribute("content", c); });
  }
  var toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeColor();
  });
  if (root.dataset.theme) syncThemeColor();

  // Border under the sticky nav once the page scrolls
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
