const hero = document.getElementById("home");
const heroBg = document.getElementById("hero-bg");
const topnav = document.getElementById("topnav");
const toggle = document.getElementById("topnav-toggle");
const navLinks = document.querySelectorAll(".topnav-links a");
const stackItems = document.querySelectorAll(".stack-item");
const yearEl = document.getElementById("year");

if (yearEl) yearEl.textContent = String(new Date().getFullYear());

function setMenuOpen(open) {
  if (!topnav || !toggle) return;
  topnav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}

function updateParallax() {
  if (!hero || !heroBg) return;
  const rect = hero.getBoundingClientRect();
  if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
  const factor = window.matchMedia("(max-width: 720px)").matches ? 0.2 : 0.35;
  heroBg.style.transform = `translate3d(0, ${-rect.top * factor}px, 0)`;
}

function updateNav() {
  if (!topnav) return;
  topnav.classList.toggle("is-solid", window.scrollY > 40);

  const ids = ["about", "stack", "design", "work", "contact"];
  let current = null;
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

  if (nearBottom) {
    current = "contact";
  } else {
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 140) current = id;
    }
  }

  navLinks.forEach((link) => {
    const id = (link.getAttribute("href") || "").slice(1);
    link.classList.toggle("is-active", id === current);
  });
}

const stackObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      stackObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

stackItems.forEach((item) => stackObserver.observe(item));

toggle?.addEventListener("click", () => {
  setMenuOpen(!topnav.classList.contains("is-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
    const id = (link.getAttribute("href") || "").slice(1);
    navLinks.forEach((item) => {
      item.classList.toggle("is-active", (item.getAttribute("href") || "").slice(1) === id);
    });
  });
});

document.addEventListener("click", (event) => {
  if (!topnav?.classList.contains("is-open")) return;
  if (!topnav.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 721px)").matches) setMenuOpen(false);
  updateParallax();
});

window.addEventListener(
  "scroll",
  () => {
    updateParallax();
    updateNav();
  },
  { passive: true }
);

updateParallax();
updateNav();
