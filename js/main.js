(function () {
  var t = document.getElementById("mob-toggle"), d = document.getElementById("mob-drawer"),
      o = document.getElementById("mob-overlay"), c = document.getElementById("drawer-close");
  function open() {
    d.removeAttribute("hidden"); o.classList.add("visible");
    t.setAttribute("aria-expanded", "true"); t.setAttribute("aria-label", "Close navigation menu");
    document.documentElement.style.overflow = "hidden";
  }
  function close() {
    d.setAttribute("hidden", ""); o.classList.remove("visible");
    t.setAttribute("aria-expanded", "false"); t.setAttribute("aria-label", "Open navigation menu");
    document.documentElement.style.overflow = "";
  }
  if (t && d && o) {
    t.addEventListener("click", function () { t.getAttribute("aria-expanded") === "true" ? close() : open(); });
    if (c) c.addEventListener("click", close);
    o.addEventListener("click", close);
    d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    d.querySelectorAll(".drawer-group-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") === "true" ? "false" : "true");
      });
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 768) close(); });
  }
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentNode, isOpen = item.classList.toggle("open");
      q.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
  var fc = document.getElementById("float-call"), ft = document.getElementById("site-footer");
  if (fc && ft && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { fc.classList.toggle("hide", e.isIntersecting); });
    }).observe(ft);
  }
})();
