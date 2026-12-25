// Liste des choix possibles pour l'ordinateur
const choixPossibles = ["Pierre", "Feuille", "Ciseaux"];
const SCORE_MAX = 5;

// Variables de suivi de la partie
let scoreJoueur = 0;
let scoreOrdi = 0;
let nbManches = 0;

// Récupération des éléments HTML via le DOM
const btnPierre = document.getElementById("btn-pierre");
const btnFeuille = document.getElementById("btn-feuille");
const btnCiseaux = document.getElementById("btn-ciseaux");
const btnRejouer = document.getElementById("btn-rejouer");

const affichageScoreJoueur = document.getElementById("score-joueur");
const affichageScoreOrdi = document.getElementById("score-ordi");
const affichageNbManches = document.getElementById("nb-manches");
const affichageChoix = document.getElementById("affichage-choix");
const affichageResultat = document.getElementById("affichage-resultat");
const panneauFin = document.getElementById("panneau-fin");
const messageFin = document.getElementById("message-fin");
const listeHistorique = document.getElementById("liste-historique");

// Retourne un choix aléatoire parmi Pierre, Feuille, Ciseaux
function choisirOrdinateur() {
    let indice = Math.floor(Math.random() * 3);
    return choixPossibles[indice];
}

// Désactiver les boutons de jeu à la fin de la partie
function desactiverBoutons() {
    btnPierre.disabled = true;
    btnFeuille.disabled = true;
    btnCiseaux.disabled = true;
}

// Réactiver les boutons de jeu lors de la réinitialisation
function activerBoutons() {
    btnPierre.disabled = false;
    btnFeuille.disabled = false;
    btnCiseaux.disabled = false;
}

// Ajouter une nouvelle manche dans la liste <ol> via manipulation de nœuds DOM
function ajouterHistorique(texte) {
    let item = document.createElement("li");
    let noeudTexte = document.createTextNode(texte);
    item.appendChild(noeudTexte);
    listeHistorique.appendChild(item);
}

// Déroulement d'une manche
function jouer(choixJoueur) {
    let choixOrdi = choisirOrdinateur();
    let resultat = "";

    nbManches++;

    // Détermination du gagnant de la manche
    if (choixJoueur === choixOrdi) {
        resultat = "Égalité";
        affichageResultat.style.color = "#b45309";
    } else if (
        (choixJoueur === "Pierre" && choixOrdi === "Ciseaux") ||
        (choixJoueur === "Feuille" && choixOrdi === "Pierre") ||
        (choixJoueur === "Ciseaux" && choixOrdi === "Feuille")
    ) {
        resultat = "Gagné !";
        scoreJoueur++;
        affichageResultat.style.color = "#15803d";
    } else {
        resultat = "Perdu !";
        scoreOrdi++;
        affichageResultat.style.color = "#b91c1c";
    }

    // Mise à jour de l'affichage dans le DOM
    affichageChoix.innerHTML = "Vous : <b>" + choixJoueur + "</b> — Ordinateur : <b>" + choixOrdi + "</b>";
    affichageResultat.innerHTML = resultat;
    affichageScoreJoueur.innerHTML = scoreJoueur;
    affichageScoreOrdi.innerHTML = scoreOrdi;
    affichageNbManches.innerHTML = nbManches;

    // Enregistrement dans l'historique
    ajouterHistorique("Vous : " + choixJoueur + " | Ordinateur : " + choixOrdi + " -> " + resultat);

    // Fin de partie si un joueur atteint 5 points
    if (scoreJoueur === SCORE_MAX || scoreOrdi === SCORE_MAX) {
        desactiverBoutons();
        panneauFin.style.display = "block";

        if (scoreJoueur === SCORE_MAX) {
            messageFin.innerHTML = "Bravo ! Vous avez gagné la partie (" + scoreJoueur + " à " + scoreOrdi + ").";
            panneauFin.style.backgroundColor = "#dcfce7";
            panneauFin.style.color = "#166534";
        } else {
            messageFin.innerHTML = "Fin de partie : l'ordinateur a gagné (" + scoreOrdi + " à " + scoreJoueur + ").";
            panneauFin.style.backgroundColor = "#fee2e2";
            panneauFin.style.color = "#991b1b";
        }
    }
}

// Réinitialiser toute la partie
function reinitialiser() {
    scoreJoueur = 0;
    scoreOrdi = 0;
    nbManches = 0;

    affichageScoreJoueur.innerHTML = "0";
    affichageScoreOrdi.innerHTML = "0";
    affichageNbManches.innerHTML = "0";
    affichageChoix.innerHTML = "Choisissez Pierre, Feuille ou Ciseaux pour commencer.";
    affichageResultat.innerHTML = "";

    panneauFin.style.display = "none";
    messageFin.innerHTML = "";

    // Suppression de tous les nœuds <li> de l'historique
    while (listeHistorique.firstChild) {
        listeHistorique.removeChild(listeHistorique.firstChild);
    }

    activerBoutons();
}

// Attribution des événements via le DOM HTML (sans onclick dans le HTML)
btnPierre.onclick = function() {
    jouer("Pierre");
};

btnFeuille.onclick = function() {
    jouer("Feuille");
};

btnCiseaux.onclick = function() {
    jouer("Ciseaux");
};

btnRejouer.onclick = function() {
    reinitialiser();
};
