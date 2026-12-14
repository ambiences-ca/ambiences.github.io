// Fade-in on scroll
const faders = document.querySelectorAll(".fade-in");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  faders.forEach(el => observer.observe(el));
} else {
  faders.forEach(el => el.classList.add("visible"));
}

// Language toggle
const storedLang = localStorage.getItem("ambiences-lang");
let currentLang = storedLang === "fr" ? "fr" : "en";
const toggleBtn = document.getElementById("langToggle");

function setLanguage(language) {
  currentLang = language;
  toggleBtn.textContent = currentLang === "en" ? "FR" : "EN";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
  localStorage.setItem("ambiences-lang", currentLang);
}

setLanguage(currentLang);
toggleBtn.addEventListener("click", () => {
  setLanguage(currentLang === "en" ? "fr" : "en");
});

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("show", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.querySelector("span").textContent = open ? "×" : "☰";
}

menuToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("show"));
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") setMenu(false);
});

document.addEventListener("click", event => {
  if (!event.target.closest(".navbar") && navLinks.classList.contains("show")) {
    setMenu(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) setMenu(false);
});
