const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const languageToggle = document.getElementById("languageToggle");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
}
menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

// Hindi is the default language on first load.
let language = "hi";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-hi]").forEach(element => {
    element.innerHTML = element.dataset[language];
  });
  languageToggle.textContent = language === "en" ? "हिन्दी" : "English";
}
languageToggle.addEventListener("click", () => setLanguage(language === "en" ? "hi" : "en"));
setLanguage("hi");