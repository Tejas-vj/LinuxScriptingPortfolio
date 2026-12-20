document.documentElement.classList.add("js");

const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const startTheme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.setAttribute("data-theme", startTheme);
themeBtn.textContent = startTheme === "dark" ? "☀" : "☾";
themeBtn.addEventListener("click", function () {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  themeBtn.textContent = next === "dark" ? "☀" : "☾";
  try { localStorage.setItem("theme", next); } catch (e) {}
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function () { navLinks.classList.toggle("active"); });
document.querySelectorAll("#navLinks a").forEach(function (link) {
  link.addEventListener("click", function () { navLinks.classList.remove("active"); });
});

document.getElementById("year").textContent = new Date().getFullYear();

const search = document.getElementById("cmdSearch");
if (search) {
  search.addEventListener("input", function () {
    const q = search.value.toLowerCase().trim();
    document.querySelectorAll("#cmdGrid .cmd").forEach(function (card) {
      card.classList.toggle("hidden", !card.textContent.toLowerCase().includes(q));
    });
  });
}

document.querySelectorAll("pre").forEach(function (pre) {
  const text = pre.innerText.trim();
  const btn = document.createElement("button");
  btn.className = "copy";
  btn.textContent = "Copy";
  btn.addEventListener("click", function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      });
    }
  });
  pre.appendChild(btn);
});

const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
} else {
  items.forEach(function (el) { el.classList.add("in"); });
}

/* ---- extra interactions ---- */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  // staggered reveal
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    var siblings = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains("reveal"); });
    el.style.transitionDelay = Math.min(siblings.indexOf(el), 8) * 70 + "ms";
  });

  // scroll progress bar
  var bar = document.createElement("div");
  bar.id = "scroll-bar";
  document.body.appendChild(bar);
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // active nav link
  var links = document.querySelectorAll('.navbar a[href^="#"]');
  var sections = Array.prototype.map.call(links, function (a) { return document.querySelector(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { if (s) spy.observe(s); });
  }

  // cursor glow and 3D tilt on cards
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".card, .terminal").forEach(function (c) {
    c.addEventListener("mousemove", function (e) {
      var r = c.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px");
      c.style.setProperty("--my", y + "px");
      if (c.classList.contains("reveal") && !c.classList.contains("in")) return;
      c.classList.add("tilting");
      var rx = ((y / r.height) - 0.5) * -8;
      var ry = ((x / r.width) - 0.5) * 8;
      c.style.transitionDelay = "0ms";
      c.style.transform = "perspective(800px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
    });
    c.addEventListener("mouseleave", function () {
      c.classList.remove("tilting");
      c.style.transform = "";
    });
  });
})();

/* ---- go to top (magnetic) ---- */
(function () {
  var btn = document.createElement("button");
  btn.id = "to-top";
  btn.type = "button";
  btn.setAttribute("aria-label", "Go to top");
  btn.textContent = "\u2191";
  document.body.appendChild(btn);

  function toggle() { btn.classList.toggle("show", window.scrollY > 400); }
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  if (reduce || window.matchMedia("(hover: none)").matches) return;
  var strength = 0.35, range = 90;
  document.addEventListener("mousemove", function (e) {
    var r = btn.getBoundingClientRect();
    var cx = r.left + r.width / 2 - (parseFloat(btn.style.getPropertyValue("--tx")) || 0);
    var cy = r.top + r.height / 2 - (parseFloat(btn.style.getPropertyValue("--ty")) || 0);
    var dx = e.clientX - cx, dy = e.clientY - cy;
    if (Math.hypot(dx, dy) < range) {
      btn.style.setProperty("--tx", dx * strength + "px");
      btn.style.setProperty("--ty", dy * strength + "px");
    } else {
      btn.style.setProperty("--tx", "0px");
      btn.style.setProperty("--ty", "0px");
    }
  });
})();

/* ---- go to top (magnetic) ---- */
(function () {
  var btn = document.createElement("button");
  btn.id = "to-top";
  btn.type = "button";
  btn.setAttribute("aria-label", "Go to top");
  btn.textContent = "\u2191";
  document.body.appendChild(btn);

  function toggle() { btn.classList.toggle("show", window.scrollY > 400); }
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  if (reduce || window.matchMedia("(hover: none)").matches) return;
  var strength = 0.35, range = 90;
  document.addEventListener("mousemove", function (e) {
    var r = btn.getBoundingClientRect();
    var cx = r.left + r.width / 2 - (parseFloat(btn.style.getPropertyValue("--tx")) || 0);
    var cy = r.top + r.height / 2 - (parseFloat(btn.style.getPropertyValue("--ty")) || 0);
    var dx = e.clientX - cx, dy = e.clientY - cy;
    if (Math.hypot(dx, dy) < range) {
      btn.style.setProperty("--tx", dx * strength + "px");
      btn.style.setProperty("--ty", dy * strength + "px");
    } else {
      btn.style.setProperty("--tx", "0px");
      btn.style.setProperty("--ty", "0px");
    }
  });
})();
