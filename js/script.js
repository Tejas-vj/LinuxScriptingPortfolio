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
