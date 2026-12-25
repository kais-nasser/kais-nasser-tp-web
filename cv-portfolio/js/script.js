// --- 1. Mode sombre / clair avec sauvegarde dans localStorage ---
const themeToggle = document.getElementById("theme-toggle");

function appliquerTheme(theme) {
  const estSombre = theme === "dark";
  document.body.classList.toggle("dark", estSombre);
  themeToggle.textContent = estSombre ? "Mode clair" : "Mode sombre";
}

const themeSauvegarde = localStorage.getItem("cv-theme") || "light";
appliquerTheme(themeSauvegarde);

themeToggle.addEventListener("click", () => {
  const nouveauTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("cv-theme", nouveauTheme);
  appliquerTheme(nouveauTheme);
});

// --- 2. Animation des barres de compétences ---
function animerCompetences() {
  const barres = document.querySelectorAll(".fill[data-level]");
  barres.forEach((barre) => {
    const niveau = barre.getAttribute("data-level");
    barre.style.width = niveau + "%";
  });
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(animerCompetences, 150);
});

// --- 3. Bouton retour en haut ---
const backToTop = document.getElementById("back-to-top");

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// --- 4. Validation du formulaire de contact ---
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  formFeedback.className = "feedback";

  if (nom.length < 2) {
    formFeedback.textContent = "Veuillez saisir votre nom complet (au moins 2 caractères).";
    formFeedback.classList.add("error");
    document.getElementById("nom").focus();
    return;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    formFeedback.textContent = "Veuillez saisir une adresse e-mail valide.";
    formFeedback.classList.add("error");
    document.getElementById("email").focus();
    return;
  }

  if (message.length < 10) {
    formFeedback.textContent = "Votre message doit contenir au moins 10 caractères.";
    formFeedback.classList.add("error");
    document.getElementById("message").focus();
    return;
  }

  formFeedback.textContent = "Merci " + nom + ", votre message a bien été envoyé !";
  formFeedback.classList.add("success");
  contactForm.reset();
});
