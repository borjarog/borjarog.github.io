(function () {
  var root = document.documentElement;
  var meta = {
    en: {
      title: "Borja Rodrigo Garrido · Data Science",
      description: "Data Science graduate (UPV, 2026) based in Valencia. ETL and BI experience at Minsait (Indra) and an explainable machine learning thesis on 2.6M Spanish Labour Force Survey records."
    },
    es: {
      title: "Borja Rodrigo Garrido · Ciencia de Datos",
      description: "Graduado en Ciencia de Datos (UPV, 2026) en Valencia. Experiencia en ETL y BI en Minsait (Indra) y un TFG de machine learning explicable sobre 2,6 millones de registros de la EPA."
    }
  };

  function setLang(lang, save) {
    root.lang = lang;
    document.title = meta[lang].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", meta[lang].description);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
    });
    if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.setLang, true); });
  });
  setLang(root.lang === "es" ? "es" : "en");

  // Border under the sticky nav once the page scrolls
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
