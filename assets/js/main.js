// Language toggle
function setLang(lang) {
  document.body.classList.remove("lang-fr", "lang-en");
  document.body.classList.add("lang-" + lang);
  localStorage.setItem("gs-lang", lang);
  document.documentElement.setAttribute("lang", lang);
  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-switch button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setLang(btn.dataset.lang);
  });
});

// Sync toggle UI with lang already applied by the inline head script
setLang(document.body.classList.contains("lang-en") ? "en" : "fr");

// Mobile nav
var navToggle = document.querySelector(".nav-toggle");
if (navToggle) {
  navToggle.addEventListener("click", function () {
    document.body.classList.toggle("nav-open");
  });
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
    });
  });
}

// Current year in footer
document.querySelectorAll(".current-year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
