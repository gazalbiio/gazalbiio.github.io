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

// Lightbox for script thumbnails
(function () {
  var thumbs = document.querySelectorAll(".script-thumb img");
  if (!thumbs.length) return;

  var overlay = document.createElement("div");
  overlay.id = "gs-lightbox";
  overlay.innerHTML =
    '<div class="gs-lb-inner">' +
      '<button class="gs-lb-close" aria-label="Close">&times;</button>' +
      '<img id="gs-lb-img" src="" alt=""/>' +
      '<div id="gs-lb-caption"></div>' +
    '</div>';
  document.body.appendChild(overlay);

  var lbImg = document.getElementById("gs-lb-img");
  var lbCap = document.getElementById("gs-lb-caption");

  function closeLb() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay || e.target.classList.contains("gs-lb-close")) {
      closeLb();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeLb();
  });

  thumbs.forEach(function (img) {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt || "";
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
})();
