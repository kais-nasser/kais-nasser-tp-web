// Définition des unités disponibles par catégorie
const unitesParCategorie = {
    longueur: [
        { code: "m", libelle: "Mètre (m)" },
        { code: "km", libelle: "Kilomètre (km)" },
        { code: "cm", libelle: "Centimètre (cm)" },
        { code: "mm", libelle: "Millimètre (mm)" }
    ],
    masse: [
        { code: "g", libelle: "Gramme (g)" },
        { code: "kg", libelle: "Kilogramme (kg)" },
        { code: "mg", libelle: "Milligramme (mg)" },
        { code: "t", libelle: "Tonne (t)" }
    ],
    temperature: [
        { code: "C", libelle: "Celsius (°C)" },
        { code: "F", libelle: "Fahrenheit (°F)" },
        { code: "K", libelle: "Kelvin (K)" }
    ],
    devises: [
        { code: "TND", libelle: "Dinar tunisien (TND)" },
        { code: "EUR", libelle: "Euro (EUR)" },
        { code: "USD", libelle: "Dollar américain (USD)" },
        { code: "GBP", libelle: "Livre sterling (GBP)" }
    ]
};

// Facteurs de conversion vers l'unité de base (mètre, gramme, TND)
const facteursLongueur = { m: 1, km: 1000, cm: 0.01, mm: 0.001 };
const facteursMasse = { g: 1, kg: 1000, mg: 0.001, t: 1000000 };
const tauxDevises = { TND: 1, EUR: 3.35, USD: 3.10, GBP: 3.95 };

// Récupération des éléments du DOM
const selectCategorie = document.getElementById("categorie");
const champValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("unite-depart");
const selectArrivee = document.getElementById("unite-arrivee");
const btnInverser = document.getElementById("btn-inverser");
const btnEffacer = document.getElementById("btn-effacer");
const formConvertisseur = document.getElementById("form-convertisseur");
const zoneResultat = document.getElementById("zone-resultat");
const zoneErreur = document.getElementById("zone-erreur");

// Vérifie si la saisie est vide
function estVide(chaine) {
    for (let i = 0; i < chaine.length; i++) {
        if (chaine.charAt(i) !== " ") {
            return false;
        }
    }
    return true;
}

// Arrondit un nombre à 2 chiffres après la virgule avec Math.floor et Math.abs
function arrondirDeuxDecimales(nombre) {
    let signe = (nombre < 0) ? -1 : 1;
    let absVal = Math.abs(nombre);
    return signe * (Math.floor(absVal * 100 + 0.5) / 100);
}

// Remplit les deux listes <select> selon la catégorie sélectionnée
function chargerUnites() {
    let cat = selectCategorie[selectCategorie.selectedIndex].value;
    let liste = unitesParCategorie[cat];

    // Vider les anciennes options
    while (selectDepart.firstChild) {
        selectDepart.removeChild(selectDepart.firstChild);
    }
    while (selectArrivee.firstChild) {
        selectArrivee.removeChild(selectArrivee.firstChild);
    }

    // Créer les nouvelles options
    for (let i = 0; i < liste.length; i++) {
        let opt1 = document.createElement("option");
        opt1.value = liste[i].code;
        opt1.appendChild(document.createTextNode(liste[i].libelle));
        selectDepart.appendChild(opt1);

        let opt2 = document.createElement("option");
        opt2.value = liste[i].code;
        opt2.appendChild(document.createTextNode(liste[i].libelle));
        selectArrivee.appendChild(opt2);
    }

    // Sélectionner deux unités différentes par défaut
    if (liste.length > 1) {
        selectArrivee.selectedIndex = 1;
    }

    convertir();
}

// Calcule et affiche la conversion
function convertir() {
    let texte = champValeur.value;

    if (estVide(texte)) {
        zoneErreur.innerHTML = "";
        zoneResultat.innerHTML = "Saisissez une valeur numérique pour obtenir le résultat.";
        return;
    }

    if (isNaN(texte)) {
        zoneErreur.innerHTML = "Erreur : veuillez entrer un nombre valide (utilisez un point pour les décimales).";
        zoneResultat.innerHTML = "---";
        return;
    }

    let val = parseFloat(texte);
    let cat = selectCategorie[selectCategorie.selectedIndex].value;
    let depart = selectDepart[selectDepart.selectedIndex].value;
    let arrivee = selectArrivee[selectArrivee.selectedIndex].value;
    let resultat = 0;

    if (cat === "longueur") {
        resultat = (val * facteursLongueur[depart]) / facteursLongueur[arrivee];
    } else if (cat === "masse") {
        resultat = (val * facteursMasse[depart]) / facteursMasse[arrivee];
    } else if (cat === "devises") {
        resultat = (val * tauxDevises[depart]) / tauxDevises[arrivee];
    } else if (cat === "temperature") {
        let enCelsius = val;
        if (depart === "F") {
            enCelsius = (val - 32) * 5 / 9;
        } else if (depart === "K") {
            enCelsius = val - 273.15;
        }

        if (arrivee === "C") {
            resultat = enCelsius;
        } else if (arrivee === "F") {
            resultat = (enCelsius * 9 / 5) + 32;
        } else if (arrivee === "K") {
            resultat = enCelsius + 273.15;
        }
    }

    zoneErreur.innerHTML = "";
    zoneResultat.innerHTML = val + " " + depart + " = " + arrondirDeuxDecimales(resultat) + " " + arrivee;
}

// Inverse l'unité de départ et l'unité d'arrivée
btnInverser.onclick = function() {
    let temp = selectDepart.selectedIndex;
    selectDepart.selectedIndex = selectArrivee.selectedIndex;
    selectArrivee.selectedIndex = temp;
    convertir();
};

// Événements dynamiques
selectCategorie.onchange = function() {
    chargerUnites();
};

selectDepart.onchange = function() {
    convertir();
};

selectArrivee.onchange = function() {
    convertir();
};

champValeur.onkeyup = function() {
    convertir();
};

formConvertisseur.onsubmit = function() {
    if (estVide(champValeur.value)) {
        zoneErreur.innerHTML = "Erreur : le champ valeur est vide.";
        champValeur.focus();
    } else {
        convertir();
    }
    return false;
};

btnEffacer.onclick = function() {
    zoneErreur.innerHTML = "";
    zoneResultat.innerHTML = "Saisissez une valeur numérique pour obtenir le résultat.";
};

// Chargement initial des unités
chargerUnites();
