// Fade-in on scroll
const faders = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

faders.forEach(el => observer.observe(el));

// Language toggle
let currentLang = "en";
const toggleBtn = document.getElementById("langToggle");

toggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "fr" : "en";
  toggleBtn.textContent = currentLang === "en" ? "FR" : "EN";

  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
});

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navUl = document.querySelector(".navbar ul");

menuToggle.addEventListener("click", () => {
  navUl.classList.toggle("show");
});
