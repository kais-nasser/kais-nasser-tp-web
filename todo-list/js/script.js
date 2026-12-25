// Tableau stockant les objets tâches { texte, terminee }
let taches = [];
let filtreActuel = "toutes";

// Récupération des éléments du DOM
const formTache = document.getElementById("form-tache");
const champTache = document.getElementById("champ-tache");
const messageErreur = document.getElementById("message-erreur");
const compteurTaches = document.getElementById("compteur-taches");
const listeTaches = document.getElementById("liste-taches");
const messageVide = document.getElementById("message-vide");

const btnToutes = document.getElementById("filtre-toutes");
const btnActives = document.getElementById("filtre-actives");
const btnTerminees = document.getElementById("filtre-terminees");

// Vérifie si une chaîne est vide ou composée uniquement d'espaces
function estVide(chaine) {
    for (let i = 0; i < chaine.length; i++) {
        if (chaine.charAt(i) !== " ") {
            return false;
        }
    }
    return true;
}

// Met en évidence le bouton de filtre actif
function mettreAJourBoutonsFiltre() {
    let boutons = [btnToutes, btnActives, btnTerminees];
    let noms = ["toutes", "actives", "terminees"];

    for (let i = 0; i < boutons.length; i++) {
        if (noms[i] === filtreActuel) {
            boutons[i].style.backgroundColor = "#1e3a8a";
            boutons[i].style.color = "white";
        } else {
            boutons[i].style.backgroundColor = "white";
            boutons[i].style.color = "#1e3a8a";
        }
    }
}

// Met à jour le compteur de tâches restantes
function mettreAJourCompteur() {
    let restantes = 0;
    for (let i = 0; i < taches.length; i++) {
        if (!taches[i].terminee) {
            restantes++;
        }
    }
    compteurTaches.innerHTML = "Tâches restantes : " + restantes;
}

// Reconstruit l'affichage de la liste dans le DOM
function afficherTaches() {
    // Vider la liste existante
    while (listeTaches.firstChild) {
        listeTaches.removeChild(listeTaches.firstChild);
    }

    let nbAffichees = 0;

    for (let i = 0; i < taches.length; i++) {
        let t = taches[i];

        // Appliquer le filtre choisi
        if (filtreActuel === "actives" && t.terminee) {
            continue;
        }
        if (filtreActuel === "terminees" && !t.terminee) {
            continue;
        }

        nbAffichees++;

        let li = document.createElement("li");

        // Case à cocher pour marquer comme terminée
        let caseCocher = document.createElement("input");
        caseCocher.type = "checkbox";
        caseCocher.checked = t.terminee;
        caseCocher.onclick = function() {
            taches[i].terminee = caseCocher.checked;
            afficherTaches();
        };

        // Texte de la tâche
        let spanTexte = document.createElement("span");
        spanTexte.className = "texte-tache";
        spanTexte.appendChild(document.createTextNode(t.texte));
        if (t.terminee) {
            spanTexte.style.textDecoration = "line-through";
            spanTexte.style.color = "#64748b";
        }

        // Zone des boutons Modifier et Supprimer
        let divActions = document.createElement("span");
        divActions.className = "actions-tache";

        let btnModif = document.createElement("button");
        btnModif.type = "button";
        btnModif.className = "btn-modifier";
        btnModif.appendChild(document.createTextNode("Modifier"));
        btnModif.onclick = function() {
            let nouveauTexte = prompt("Modifier la tâche :", taches[i].texte);
            if (nouveauTexte !== null && !estVide(nouveauTexte)) {
                taches[i].texte = nouveauTexte;
                afficherTaches();
            }
        };

        let btnSupp = document.createElement("button");
        btnSupp.type = "button";
        btnSupp.className = "btn-supprimer";
        btnSupp.appendChild(document.createTextNode("Supprimer"));
        btnSupp.onclick = function() {
            taches.splice(i, 1);
            afficherTaches();
        };

        divActions.appendChild(btnModif);
        divActions.appendChild(btnSupp);

        li.appendChild(caseCocher);
        li.appendChild(spanTexte);
        li.appendChild(divActions);
        listeTaches.appendChild(li);
    }

    if (nbAffichees === 0) {
        messageVide.style.display = "block";
    } else {
        messageVide.style.display = "none";
    }

    mettreAJourCompteur();
    mettreAJourBoutonsFiltre();
}

// Ajout d'une tâche (clic sur Ajouter ou touche Entrée)
formTache.onsubmit = function() {
    let texte = champTache.value;

    if (estVide(texte)) {
        messageErreur.innerHTML = "Veuillez saisir une tâche avant d'ajouter.";
        champTache.focus();
        return false;
    }

    messageErreur.innerHTML = "";
    taches.push({ texte: texte, terminee: false });
    champTache.value = "";
    champTache.focus();
    afficherTaches();
    return false;
};

// Événements sur les filtres
btnToutes.onclick = function() {
    filtreActuel = "toutes";
    afficherTaches();
};

btnActives.onclick = function() {
    filtreActuel = "actives";
    afficherTaches();
};

btnTerminees.onclick = function() {
    filtreActuel = "terminees";
    afficherTaches();
};

// Initialisation de l'affichage
afficherTaches();
