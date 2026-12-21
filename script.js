const toggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
let language = "en";

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", language === "ar"
    ? (open ? "إغلاق القائمة" : "فتح القائمة")
    : (open ? "Close menu" : "Open menu"));
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.body.dir = next === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(el => {
    el.innerHTML = el.dataset[next];
  });
  toggle.textContent = next === "en" ? "العربية" : "English";
  toggle.setAttribute("aria-label", next === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية");
  document.querySelector(".site-header .brand").setAttribute("aria-label", next === "ar" ? "الرئيسية" : "Home");
  nav.setAttribute("aria-label", next === "ar" ? "التنقل الرئيسي" : "Main navigation");
  setMenu(nav.classList.contains("open"));
}
toggle.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
