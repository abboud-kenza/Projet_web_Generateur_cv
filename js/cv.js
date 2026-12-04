// Afficher toutes les données saisies dans l’aperçu du CV.
export function mettreAJourCV(formulaire, cv, listeCompetences) {
    const donnees = formulaire.elements;

    // Informations personnelles
    document.querySelector("#cv-nom").textContent =
        donnees.nom.value || "Votre nom";

    let coordonnees = [];

    if (donnees.courriel.value !== "") {
        coordonnees.push(donnees.courriel.value);
    }

    if (donnees.telephone.value !== "") {
        coordonnees.push(donnees.telephone.value);
    }

    if (donnees.ville.value !== "") {
        coordonnees.push(donnees.ville.value);
    }

    document.querySelector("#cv-coordonnees").textContent =
        coordonnees.length > 0
            ? coordonnees.join(" · ")
            : "Courriel · Téléphone · Ville";

    document.querySelector("#cv-profil").textContent =
        donnees.profil.value || "Votre profil professionnel";

    // Expériences professionnelles
    afficherExperiences(formulaire);

    // Formations
    afficherFormations(formulaire);

    // Compétences séparées par des virgules
    afficherCompetences(
        donnees.competences.value,
        listeCompetences
    );

    // Modifier le thème du CV
    cv.className = "cv " + donnees.couleur.value;
}

// Afficher toutes les expériences dans l’aperçu.
export function afficherExperiences(formulaire) {
    const cvExperiences =
        document.querySelector("#cv-experiences");

    const experiences =
        formulaire.querySelectorAll(".experience-item");

    // Effacer l’ancien contenu avant de le reconstruire.
    cvExperiences.textContent = "";

    for (let i = 0; i < experiences.length; i++) {
        const poste =
            experiences[i].querySelector(
                '[data-field="poste"]'
            ).value;

        const entreprise =
            experiences[i].querySelector(
                '[data-field="entreprise"]'
            ).value;

        const dates =
            experiences[i].querySelector(
                '[data-field="dates"]'
            ).value;

        const description =
            experiences[i].querySelector(
                '[data-field="description"]'
            ).value;

        if (
            poste === "" &&
            entreprise === "" &&
            dates === "" &&
            description === ""
        ) {
            continue;
        }

        const titre = document.createElement("h4");
        titre.textContent = poste || "Titre du poste";

        const details = document.createElement("p");

        let informations = [];

        if (entreprise !== "") {
            informations.push(entreprise);
        }

        if (dates !== "") {
            informations.push(dates);
        }

        details.textContent = informations.join(" · ");

        const texteDescription = document.createElement("p");
        texteDescription.textContent = description;

        cvExperiences.appendChild(titre);
        cvExperiences.appendChild(details);
        cvExperiences.appendChild(texteDescription);
    }
}

// Afficher toutes les formations dans l’aperçu.
export function afficherFormations(formulaire) {
    const cvFormations =
        document.querySelector("#cv-formations");

    const formations =
        formulaire.querySelectorAll(".formation-item");

    // Effacer l’ancien contenu avant de le reconstruire.
    cvFormations.textContent = "";

    for (let i = 0; i < formations.length; i++) {
        const diplome =
            formations[i].querySelector(
                '[data-field="diplome"]'
            ).value;

        const etablissement =
            formations[i].querySelector(
                '[data-field="etablissement"]'
            ).value;

        const dates =
            formations[i].querySelector(
                '[data-field="dates"]'
            ).value;

        if (
            diplome === "" &&
            etablissement === "" &&
            dates === ""
        ) {
            continue;
        }

        const titre = document.createElement("h4");
        titre.textContent = diplome || "Diplôme ou programme";

        const details = document.createElement("p");

        let informations = [];

        if (etablissement !== "") {
            informations.push(etablissement);
        }

        if (dates !== "") {
            informations.push(dates);
        }

        details.textContent = informations.join(" · ");

        cvFormations.appendChild(titre);
        cvFormations.appendChild(details);
    }
}

// Afficher les compétences sous forme de liste.
export function afficherCompetences(texte, liste) {
    liste.textContent = "";

    const tableauCompetences = texte.split(",");
    let nombreCompetences = 0;

    for (let i = 0; i < tableauCompetences.length; i++) {
        const competence = tableauCompetences[i].trim();

        if (competence !== "") {
            const elementListe =
                document.createElement("li");

            elementListe.textContent = competence;
            liste.appendChild(elementListe);

            nombreCompetences++;
        }
    }

    if (nombreCompetences === 0) {
        const elementListe =
            document.createElement("li");

        elementListe.textContent = "Vos compétences";
        liste.appendChild(elementListe);
    }
}