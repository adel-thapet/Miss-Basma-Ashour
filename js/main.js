// Change this number to the teacher's WhatsApp number.
// Use country code, digits only. Example: 201001234567
const WHATSAPP_NUMBER = "201554562630";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const langToggle = document.getElementById("langToggle");
const translatable = document.querySelectorAll("[data-ar][data-en]");

let currentLanguage = "ar";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  translatable.forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  langToggle.textContent = language === "ar" ? "English" : "عربي";
  menuToggle.setAttribute("aria-label", language === "ar" ? "فتح القائمة" : "Open menu");
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function updateWhatsAppLinks() {
  const message = currentLanguage === "ar"
    ? "مرحبًا، أريد الاستفسار عن دروس اللغة الإنجليزية للمرحلة الابتدائية أو الإعدادية."
    : "Hello, I'd like to ask about English lessons for primary or preparatory students.";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    link.href = url;
  });
}


const yearText = document.querySelector(".footer p");
if (yearText) {
  yearText.innerHTML = yearText.innerHTML.replace("<YEAR>", new Date().getFullYear());
}

updateWhatsAppLinks();
langToggle.addEventListener("click", updateWhatsAppLinks);
