// Importer les fonctions de mise à jour du CV.
import {
    mettreAJourCV
} from "./cv.js";

// Sélectionner les éléments principaux de la page.
const formulaire = document.querySelector("#form-cv");
const cv = document.querySelector("#cv");
const listeCompetences = document.querySelector("#cv-competences");
const boutonImprimer = document.querySelector("#bouton-imprimer");

// Sélectionner les boutons et les conteneurs dynamiques.
const boutonAjouterExperience =
    document.querySelector("#ajouter-experience");

const boutonAjouterFormation =
    document.querySelector("#ajouter-formation");

const experiencesContainer =
    document.querySelector("#experiences-container");

const formationsContainer =
    document.querySelector("#formations-container");

// Sélectionner les modèles de blocs.
const modeleExperience =
    document.querySelector("#experience-template");

const modeleFormation =
    document.querySelector("#formation-template");

// Mettre à jour le CV pendant la saisie.
formulaire.addEventListener("input", function () {
    mettreAJourCV(formulaire, cv, listeCompetences);
});

// Mettre à jour le thème lors du changement de sélection.
formulaire.addEventListener("change", function () {
    mettreAJourCV(formulaire, cv, listeCompetences);
});

// Ajouter une nouvelle expérience au formulaire.
boutonAjouterExperience.addEventListener("click", function () {
    const nouvelleExperience =
        modeleExperience.content.firstElementChild.cloneNode(true);

    experiencesContainer.appendChild(nouvelleExperience);
    mettreAJourCV(formulaire, cv, listeCompetences);
});

// Ajouter une nouvelle formation au formulaire.
boutonAjouterFormation.addEventListener("click", function () {
    const nouvelleFormation =
        modeleFormation.content.firstElementChild.cloneNode(true);

    formationsContainer.appendChild(nouvelleFormation);
    mettreAJourCV(formulaire, cv, listeCompetences);
});

// Afficher la fenêtre d’impression ou d’enregistrement PDF.
boutonImprimer.addEventListener("click", function () {
    window.print();
});

// Initialiser le CV au chargement de la page.
mettreAJourCV(formulaire, cv, listeCompetences);