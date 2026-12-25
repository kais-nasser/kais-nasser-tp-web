// Vérifie si un champ texte est vide
function estVide(chaine) {
    for (let i = 0; i < chaine.length; i++) {
        if (chaine.charAt(i) !== " ") {
            return false;
        }
    }
    return true;
}

// --- Ouverture / fermeture du menu de navigation ---
const btnMenu = document.getElementById("btn-menu");
const menuPrincipal = document.getElementById("menu-principal");

btnMenu.onclick = function() {
    if (getComputedStyle(menuPrincipal).display === "none") {
        menuPrincipal.style.display = "block";
    } else {
        menuPrincipal.style.display = "none";
    }
};

// --- Validation du formulaire de réservation ---
const formReservation = document.getElementById("form-reservation");
const messageReservation = document.getElementById("message-reservation");
const btnResetResa = document.getElementById("btn-reset-resa");

formReservation.onsubmit = function() {
    let nom = document.getElementById("nom-client").value;
    let dateResa = document.getElementById("date-resa").value;
    let nbTexte = document.getElementById("nb-personnes").value;
    let nb = parseInt(nbTexte, 10);

    if (estVide(nom)) {
        messageReservation.innerHTML = "Erreur : veuillez indiquer votre nom.";
        messageReservation.style.color = "#dc2626";
        document.getElementById("nom-client").focus();
        return false;
    }

    if (estVide(dateResa)) {
        messageReservation.innerHTML = "Erreur : veuillez choisir une date de réservation.";
        messageReservation.style.color = "#dc2626";
        document.getElementById("date-resa").focus();
        return false;
    }

    if (isNaN(nb) || nb < 1 || nb > 20) {
        messageReservation.innerHTML = "Erreur : le nombre de personnes doit être compris entre 1 et 20.";
        messageReservation.style.color = "#dc2626";
        document.getElementById("nb-personnes").focus();
        return false;
    }

    messageReservation.innerHTML = "Réservation confirmée pour " + nom + " le " + dateResa + " (" + nb + " personne(s)).";
    messageReservation.style.color = "#15803d";
    formReservation.reset();
    return false;
};

btnResetResa.onclick = function() {
    messageReservation.innerHTML = "";
};
